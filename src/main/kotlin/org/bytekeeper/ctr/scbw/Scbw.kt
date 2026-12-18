package org.bytekeeper.ctr.scbw

import com.fasterxml.jackson.annotation.JsonIgnoreProperties
import org.apache.logging.log4j.LogManager
import org.bytekeeper.ctr.*
import org.bytekeeper.ctr.repository.*
import org.springframework.stereotype.Service
import java.nio.file.Files
import java.nio.file.LinkOption
import java.nio.file.Path
import java.nio.file.StandardCopyOption
import java.time.Instant
import java.util.*
import java.util.concurrent.TimeUnit
import java.util.zip.ZipInputStream
import jakarta.annotation.PreDestroy
import jakarta.persistence.EntityManager
import tools.jackson.module.kotlin.jacksonObjectMapper
import tools.jackson.module.kotlin.readValue
import kotlin.concurrent.thread
import kotlin.streams.asSequence

const val killTimeout = 20L
const val LOG_LIMIT = 200 * 1024
const val MAX_GAME_FILE_SIZE = 50L * 1024 * 1024
const val MAX_UNZIPPED_BOT_SIZE = 1024L * 1024 * 1024

@Service
class Scbw(
    private val botRepository: BotRepository,
    private val unitEventRepository: UnitEventsRepository,
    private val entityManager: EntityManager,
    private val botSources: BotSources,
    private val scbwConfig: ScbwConfig,
    private val config: Config,
    private val events: Events,
    private val publisher: Publisher,
    private val botService: BotService
) {
    private val log = LogManager.getLogger()

    @Volatile
    private var shuttingDown: Boolean = false


    @PreDestroy
    fun killContainers() {
        log.info("Killing remaining containers...")
        shuttingDown = true
        Docker.retrieveContainersWithName("GAME_CTR")
            .parallelStream()
            .forEach { Docker.killContainer(it) }
    }

    fun checkBotDirectory(bot: Bot) {
        val name = bot.name
        if (!isValidBotName(name)) {
            botService.disableBot(bot, "Invalid bot name!")
            throw BotFolderInvalid("Bot name '$name' is not allowed.")
        }
        val botDir = scbwConfig.botsDir.resolve(name)
        val aiDir = botDir.resolve("AI")
        val readDir = botDir.resolve("read")
        val writeDir = botDir.resolve("write")
        val botJsonDef = botDir.resolve("bot.json")
        val bwapiDll = botDir.resolve("BWAPI.dll")

        val extension = BotType.valueOf(bot.botType).extension
        val missingFiles =
            arrayOf(botDir, aiDir, readDir, writeDir, botJsonDef, bwapiDll).filter { !it.toFile().exists() }
        val aiFiles = if (aiDir.toFile().exists()) Files.list(aiDir).use {
            it.asSequence().map {
                it.last().toString()
            }.filter {
                !it.startsWith("bwapi", true) || !it.endsWith(".dll", true)
            }.count { it.endsWith(".$extension", true) }
        } else 0
        if (missingFiles.isNotEmpty() || aiFiles == 0 || aiFiles > 1) {
            botService.disableBot(bot, "Invalid file structure!")
            throw BotFolderInvalid("Bot $name has an invalid data dir, the following files are missing: ${missingFiles.joinToString()}; number of AI files: $aiFiles.")
        }
    }


    fun setupOrUpdateBot(botInfo: BotInfo) {
        check(!botInfo.disabled)

        val name = botInfo.name

        val botDir = scbwConfig.botsDir.resolve(name)
        val aiDir = botDir.resolve("AI")
        val readDir = botDir.resolve("read")
        val writeDir = botDir.resolve("write")
        val additionalReadPath = botDir.resolve("additionalRead")
        val botJsonDef = botDir.resolve("bot.json")
        val bwapiDll = botDir.resolve("BWAPI.dll")

        log.info("Checking $name for updates...")
        val bot = botRepository.findByName(name)!!

        if (bot.lastUpdated?.isBefore(botInfo.lastUpdated) == false) {
            log.info("Bot $name is already up-to-date.")
            return
        }


        log.info("Bot $name was updated ${botInfo.lastUpdated}${if (bot.lastUpdated != null) ", local version is from " + bot.lastUpdated else ""}, deleting AI dir")

        deleteDirectory(aiDir)

        if (botInfo.clearReadDirectory) {
            log.info("Clearing READ of bot as requested.")
            deleteDirectory(readDir)
        }

        log.info("Setting up SCBW.play directory structure for $name")
        Files.createDirectories(botDir)
        Files.createDirectories(aiDir)
        Files.createDirectories(readDir)
        Files.createDirectories(writeDir)
        Files.createDirectories(botDir.resolve("write"))

        log.info("Downloading $name's BWAPI.dll")
        botSources.downloadBwapiDLL(botInfo).use {
            Files.copy(it, bwapiDll, StandardCopyOption.REPLACE_EXISTING)
        }
        log.info("Downloading $name's binary")
        val download = botSources.downloadBinary(botInfo)
        val zipSource = config.botBinariesHistoryPath?.resolve(name)?.resolve("binary_${Instant.now().epochSecond}.zip")
            ?.let { historyFile ->
                log.info("Saving bot history to $historyFile")
                Files.createDirectories(historyFile.parent)
                download.use { Files.copy(it, historyFile, StandardCopyOption.REPLACE_EXISTING) }
                Files.newInputStream(historyFile)
            } ?: download.also { log.info("No history path was given, passing download through") }
        ZipInputStream(zipSource).use { unzipBot(it, aiDir) }
        jacksonObjectMapper().writeValue(
            botJsonDef.toFile(), BotJson(
                name,
                when (botInfo.race) {
                    Race.TERRAN -> "Terran"
                    Race.ZERG -> "Zerg"
                    Race.PROTOSS -> "Protoss"
                    Race.RANDOM -> "Random"
                }, botInfo.botType
            )
        )
        if (additionalReadPath.toFile().exists() && Files.isDirectory(additionalReadPath)) {
            log.info("There are additional 'read' files that will be copied to the read directory")
            Files.newDirectoryStream(additionalReadPath).use {
                it.forEach {
                    Files.copy(it, readDir.resolve(it.fileName), StandardCopyOption.REPLACE_EXISTING)
                }
            }
        }
        log.info("Successfully setup $name")
        events.post(BotBinaryUpdated(bot, botInfo.lastUpdated, bot.mapPools()))
    }

    fun runGame(gameConfig: GameConfig) {
        ScbwGameRunner(gameConfig).run()
    }

    fun readDirectoryOf(bot: Bot): Path {
        val botDir = scbwConfig.botsDir.resolve(bot.name)
        return botDir.resolve("read")
    }

    data class GameConfig(val bots: List<String>, val mapPool: SCMapPool, val gameName: String)

    private inner class ScbwGameRunner(val gameConfig: GameConfig) {
        private val log = LogManager.getLogger()
        private val bots = gameConfig.bots
        private val map = gameConfig.mapPool.random()
        private val gameName = gameConfig.gameName
        private val dockerPrefix = "GAME_${gameName}"
        private val selectableRaces = listOf(Race.ZERG, Race.TERRAN, Race.PROTOSS)

        fun Race.toScbw() = when (this) {
            Race.ZERG -> "Z"
            Race.TERRAN -> "T"
            Race.PROTOSS -> "P"
            Race.RANDOM -> "R"
        }

        fun run() {
            val botsParticipating = "${bots[0]} vs ${bots[1]}"
            log.info("Upcoming: $gameName: $botsParticipating on pool ${gameConfig.mapPool.name}, map ${map.mapName}")
            val cmd = mutableListOf("scbw.play", "--headless")

            fun addParameter(par: String, vararg value: Any?) {
                val notNull = value.filterNotNull()
                if (notNull.isEmpty()) return
                cmd += par
                cmd += value.joinToString(" ") { it.toString() }
            }

            cmd += "--bots"

            val botA = botRepository.findByName(bots[0])!!
            val botB = botRepository.findByName(bots[1])!!
            val botARace = if (botA.race == Race.RANDOM) selectableRaces.random() else botA.race
            val botBRace = if (botB.race == Race.RANDOM) selectableRaces.random() else botB.race
            cmd += "${bots[0]}:${botARace.toScbw()}"
            cmd += "${bots[1]}:${botBRace.toScbw()}"

            addParameter("--timeout", scbwConfig.realtimeTimeoutSeconds)
            addParameter("--bot_dir", scbwConfig.botsDir)
            addParameter("--map", map.fileName)
            addParameter("--game_dir", scbwConfig.gamesDir)
            addParameter("--game_speed", scbwConfig.gameSpeed)
            addParameter("--game_name", gameName)
            addParameter("--docker_image", scbwConfig.dockerImage)
            addParameter("--timeout_at_frame", scbwConfig.frameTimeout)
            addParameter("--nano_cpus", scbwConfig.botCpuNanosLimit)
            addParameter("--mem_limit", scbwConfig.botMemoryLimit)
//            cmd += "--log_level"
//            cmd += "DEBUG"
            val process = ProcessBuilder(cmd)
                .redirectErrorStream(true)
                .start()
            thread(true) {
                process.inputStream.bufferedReader().use { reader ->
                    reader.lineSequence().forEach { log.info("$gameName - $it") }
                }
            }

            try {
                val hardTimeLimit = scbwConfig.realtimeTimeoutSeconds + 30L
                val exited = process.waitFor(hardTimeLimit, TimeUnit.SECONDS)

                if (!exited) {
                    log.error("Timeout - killing game $gameName, $botsParticipating")
                    return
                }
                if (shuttingDown) {
                    throw InterruptedException()
                }
                log.info("Successfully completed game $botsParticipating")

            } finally {
                if (process.isAlive) {
                    process.destroy()
                    val killed = process.waitFor(killTimeout, TimeUnit.SECONDS)
                    if (!killed) {
                        throw FailedToKillSCBW("Could not kill scbw.play after $killTimeout seconds")
                    }
                }
                // Wait for a short while to make sure scores and results are written
                Thread.sleep(2000)
                cleanUpBotContainers()
                // Try to move results
                publisher.preparePublish {
                    moveResult(scbwConfig.gamesDir, gameName, bots, botA, botARace, botB, botBRace)
                }
                if (scbwConfig.deleteGamesInGameDir) {
                    deleteDirectory(scbwConfig.gamesDir.resolve("GAME_$gameName"))
                } else {
                    log.warn("Deleting game dirs is switched off, the ${scbwConfig.gamesDir.toFile().absolutePath} might run full.")
                }
            }
        }

        private fun cleanUpBotContainers() {
            Docker.retrieveContainersWithName(dockerPrefix)
                .forEach {
                    log.info("Killing game ${gameConfig.gameName}, bot container $it")
                    val killed = Docker.killContainer(it)
                        .waitFor(killTimeout, TimeUnit.SECONDS)
                    if (!killed) {
                        throw FailedToKillContainer("Couldn't kill container $it after $killTimeout seconds")
                    }
                }
        }

        private fun moveResult(
            gameDir: Path,
            gameName: String,
            bots: List<String>,
            botA: Bot,
            botARace: Race,
            botB: Bot,
            botBRace: Race
        ) {
            val mapper = jacksonObjectMapper()
            val gamePath = gameDir.resolve("GAME_$gameName")
            val botsPath = config.dataBasePath.resolve("bots")
            val botResults = bots.mapIndexed { index, name ->
                val botPath = botsPath.resolve(name)
                Files.createDirectories(botPath)
                val replayPath = gameFile(gamePath.resolve("player_$index.rep"))
                if (replayPath != null) {
                    val enemies = bots.filterNot { it == name }.joinToString(" ")
                    val mapName = map.mapName
                    Files.move(replayPath, botPath.resolve("$name vs $enemies $mapName $gameName.rep"))
                }

                // Save crashlogs
                val targetLogsPath = botPath.resolve("logs")
                Files.createDirectories(targetLogsPath)
                val crashLogSourceDir = gamePath.resolve("crashes_$index")
                if (crashLogSourceDir.toFile().exists() && Files.isDirectory(crashLogSourceDir)) {
                    Files.newDirectoryStream(crashLogSourceDir).use {
                        it.forEach { crashLog ->
                            moveLog(crashLog, targetLogsPath.resolve("${gameName}_${crashLog.fileName}"))
                        }
                    }
                }
                val logDir = gamePath.resolve("logs_$index")
                val frameCount = gameFile(logDir.resolve("frames.csv"))?.let { frameFile ->
                    try {
                        Files.newBufferedReader(frameFile).useLines { lines ->
                            var lastLine = ""
                            var sumFrameTime: Double? = null
                            for (line in lines) {
                                lastLine = if (line.isNotBlank()) line else lastLine
                                if (sumFrameTime == null)
                                    sumFrameTime = 0.0
                                else sumFrameTime += line.split(',')[1].toDouble()

                            }
                            FrameResult(
                                try {
                                    lastLine.substringBefore(',').toInt()
                                } catch (_: NumberFormatException) {
                                    0
                                },
                                sumFrameTime ?: 0.0
                            )
                        }
                    } catch (e: Exception) {
                        log.warn("Ignoring invalid frames.csv of $name in $gameName: ${e.message}")
                        null
                    }
                }

                val unitEvents = gameFile(logDir.resolve("unit_events.csv"))?.let { unitEventFile ->
                    try {
                        Files.readAllLines(unitEventFile).drop(1)
                    } catch (e: Exception) {
                        log.warn("Ignoring invalid unit_events.csv of $name in $gameName: ${e.message}")
                        null
                    }
                } ?: emptyList()

                // A missing or unreadable scores file counts as a crash of this bot.
                val scores = gameFile(logDir.resolve("scores.json"))?.let { scoresFile ->
                    try {
                        mapper.readValue<ScoresJson>(scoresFile.toFile())
                    } catch (e: Exception) {
                        log.warn("Ignoring invalid scores.json of $name in $gameName: ${e.message}")
                        null
                    }
                }
                if (scores?.is_crashed != false) {
                    moveLog(logDir.resolve("game.log"), targetLogsPath.resolve("${gameName}_game.log"))
                    moveLog(logDir.resolve("bot.log"), targetLogsPath.resolve("${gameName}_bot.log"))
                }

                return@mapIndexed BotResult(scores, frameCount, unitEvents)
            }
            val frameCount = botResults.mapNotNull { it.frames?.frameCount }.minOrNull()
            val resultFile = gamePath.resolve("result.json").toFile()
            val gameId = UUID.randomUUID()
            try {
                persistUnitEvents(gameId, botA, botResults[0].unitEvents, botB, botResults[1].unitEvents)
            } catch (e: Exception) {
                log.error("Could not save unit events of $gameName", e)
            }
            if (resultFile.exists()) {
                val result = mapper.readValue<ResultJson>(resultFile)
                // Same condition as scbw.play's own copy: only when the containers did not time out.
                if (scbwConfig.readOverWrite && !result.is_realtime_outed) {
                    bots.forEachIndexed { index, name ->
                        try {
                            copyWriteDir(gamePath.resolve("write_$index"), scbwConfig.botsDir.resolve(name).resolve("read"))
                        } catch (e: Exception) {
                            log.error("Could not copy the write directory of $name to its read directory", e)
                        }
                    }
                }
                if (result.winner != null && result.loser != null) {
                    val winnerBot = if (result.winner == botA.name) botA else botB
                    val loserBot = if (result.winner == botA.name) botB else botA
                    events.post(
                        GameEnded(
                            gameId,
                            winnerBot,
                            if (winnerBot == botA) botARace else botBRace,
                            loserBot,
                            if (loserBot == botB) botBRace else botARace,
                            gameConfig.mapPool,
                            map,
                            Instant.now(),
                            result.game_time,
                            gameConfig.gameName,
                            frameCount
                        )
                    )
                } else {
                    if (result.is_crashed == true) {
                        events.post(
                            GameCrashed(
                                gameId,
                                botA,
                                botARace,
                                botB,
                                botBRace,
                                gameConfig.mapPool,
                                map,
                                botResults[0].scores?.is_crashed != false,
                                botResults[1].scores?.is_crashed != false,
                                Instant.now(),
                                result.game_time,
                                gameConfig.gameName,
                                frameCount
                            )
                        )
                    } else {
                        val gameTimedOut = result.is_gametime_outed == true
                        require(gameTimedOut || result.is_realtime_outed)

                        events.post(GameTimedOut(
                            gameId,
                            botA,
                            botARace,
                            botB,
                            botBRace,
                            botResults[0].scores?.let { it.kill_score + it.razing_score } ?: 0,
                            botResults[1].scores?.let { it.kill_score + it.razing_score } ?: 0,
                            gameConfig.mapPool,
                            map,
                            Instant.now(),
                            result.is_realtime_outed,
                            gameTimedOut,
                            result.game_time,
                            gameConfig.gameName,
                            frameCount))
                    }
                }
            } else {
                events.post(
                    GameFailedToStart(
                        gameId,
                        botA,
                        botARace,
                        botB,
                        botBRace,
                        gameConfig.mapPool,
                        map,
                        Instant.now(),
                        gameConfig.gameName
                    )
                )
            }
        }

        private fun persistUnitEvents(
            gameId: UUID,
            botA: Bot,
            botAEvents: List<String>,
            botB: Bot,
            botBEvents: List<String>
        ) {
            val game = entityManager.getReference(GameResult::class.java, gameId)
            fun preprocess(bot: Bot, events: List<String>): List<UnitEvent> {
                fun toUnitEvent(fld: List<String>): UnitEvent? {
                    if (!fld[2].toBoolean()) return null
                    val pos = fld[5].split('(', ')', ',')
                    val unitTypeString = fld[4].replace(' ', '_')
                    val unitType = UnitType.fromLogEvent(unitTypeString)
                    if (unitType == UnitType.UNKNOWN)
                        log.error("Could not found unit type for $unitTypeString!")
                    return UnitEvent(
                        fld[0].toInt(),
                        UnitEventType.fromLogEvent(fld[1]),
                        game,
                        bot,
                        fld[3].toShort(),
                        unitType,
                        pos[1].toShort(), pos[2].toShort()
                    )
                }
                var invalidLines = 0
                val parsed = events.mapNotNull { line ->
                    try {
                        toUnitEvent(CSV.parseLine(line))
                    } catch (e: Exception) {
                        invalidLines++
                        null
                    }
                }
                if (invalidLines > 0) log.warn("Ignored $invalidLines invalid unit event lines of ${bot.name}")
                return parsed
                    .filter {
                        it.event != UnitEventType.UNIT_RENEGADE &&
                                when (it.unitType) {
                                    UnitType.SPELL_DARK_SWARM, UnitType.SPELL_DISRUPTION_WEB, UnitType.SPELL_SCANNER_SWEEP -> it.event == UnitEventType.UNIT_CREATE
                                    else -> true
                                }
                    }
            }

            val botAProcessedEvents = preprocess(botA, botAEvents)
            val botBProcessedEvents = preprocess(botB, botBEvents)
            unitEventRepository.saveAll(botAProcessedEvents)
            unitEventRepository.saveAll(botBProcessedEvents)
//            val grb = GameResultOuterClass.GameResult.newBuilder()
//                    .setGameIdLSB(gameId.leastSignificantBits)
//                    .setGameIdMSB(gameId.mostSignificantBits)
//            botAProcessedEvents.fold(grb.botABuilder
//                    .setId(botA.id ?: -1),
//                    GameResultOuterClass.BotResult.Builder::addFromUnitEvent).build()
//            botAProcessedEvents.fold(grb.botBBuilder
//                    .setId(botB.id ?: -1),
//                    GameResultOuterClass.BotResult.Builder::addFromUnitEvent).build()
        }

        private fun moveLog(source: Path, dest: Path) {
            if (!Files.isRegularFile(source, LinkOption.NOFOLLOW_LINKS)) return
            if (Files.size(source) > LOG_LIMIT) {
                dest.toFile().writeText("Log file exceeds limit of $LOG_LIMIT bytes!")
            } else
                Files.move(source, dest)
        }
    }
}

class BotJson(
    val name: String,
    val race: String,
    val botType: String
)

@JsonIgnoreProperties(ignoreUnknown = true)
class ResultJson(
    val bots: List<String>,
    // scbw.play writes null for checks it did not reach, e.g. both are null after a realtime timeout.
    val is_crashed: Boolean?,
    val is_gametime_outed: Boolean?,
    val is_realtime_outed: Boolean,
    val game_time: Double,
    val winner: String? = null,
    val loser: String? = null
)

@JsonIgnoreProperties(ignoreUnknown = true)
class ScoresJson(
    val is_winner: Boolean,
    val is_crashed: Boolean,
    val building_score: Int,
    val kill_score: Int,
    val razing_score: Int,
    val unit_score: Int
)

class FrameResult(val frameCount: Int, val sumFrameTime: Double)
class BotResult(val scores: ScoresJson?, val frames: FrameResult?, val unitEvents: List<String>)

class BotFolderInvalid(message: String) : java.lang.RuntimeException(message)
class FailedToLimitResources(message: String) : RuntimeException(message)
class FailedToKillContainer(message: String) : RuntimeException(message)
class FailedToKillSCBW(message: String) : RuntimeException(message)
class BotNotFoundException(message: String) : RuntimeException(message)
class InvalidBotfileException(message: String) : RuntimeException(message)

// Bot zips come from untrusted authors, so no entry may end up outside targetDir or fill the disk.
fun unzipBot(zipIn: ZipInputStream, targetDir: Path, maxBytes: Long = MAX_UNZIPPED_BOT_SIZE) {
    val root = targetDir.toAbsolutePath().normalize()
    val buffer = ByteArray(64 * 1024)
    var totalBytes = 0L
    while (true) {
        val entry = zipIn.nextEntry ?: return
        val path = root.resolve(entry.name).normalize()
        if (!path.startsWith(root))
            throw InvalidBotfileException("Bot zip contains invalid path '${entry.name}' (exploitation attempt?)")
        if (entry.isDirectory) {
            Files.createDirectories(path)
        } else {
            Files.createDirectories(path.parent)
            Files.newOutputStream(path).use { out ->
                while (true) {
                    val read = zipIn.read(buffer)
                    if (read < 0) break
                    totalBytes += read
                    if (totalBytes > maxBytes)
                        throw InvalidBotfileException("Bot zip unpacks to more than $maxBytes bytes")
                    out.write(buffer, 0, read)
                }
            }
        }
    }
}

// Bots write into the game folder, so a file there could be a link to a file on this host, a pipe or huge.
fun gameFile(path: Path): Path? =
    path.takeIf { Files.isRegularFile(it, LinkOption.NOFOLLOW_LINKS) && Files.size(it) <= MAX_GAME_FILE_SIZE }

// Replaces scbw.play's --read_overwrite, which follows links and so lets a bot copy any file of this host.
fun copyWriteDir(writeDir: Path, readDir: Path) {
    if (!Files.isDirectory(writeDir, LinkOption.NOFOLLOW_LINKS)) return
    Files.walk(writeDir).use { paths ->
        paths.forEach { source ->
            val target = readDir.resolve(writeDir.relativize(source).toString())
            if (Files.isDirectory(source, LinkOption.NOFOLLOW_LINKS)) {
                Files.createDirectories(target)
            } else if (Files.isRegularFile(source, LinkOption.NOFOLLOW_LINKS)) {
                Files.copy(source, target, StandardCopyOption.REPLACE_EXISTING)
            }
        }
    }
}