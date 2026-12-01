package org.bytekeeper.ctr.publish

import org.assertj.core.api.Assertions
import org.bytekeeper.ctr.*
import org.bytekeeper.ctr.repository.*
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.extension.ExtendWith
import org.mockito.ArgumentMatchers
import org.mockito.BDDMockito.given
import org.mockito.Mock
import org.mockito.junit.jupiter.MockitoExtension
import java.io.BufferedWriter
import java.io.StringWriter
import java.time.Duration
import java.time.Instant
import java.time.LocalDateTime
import java.time.ZoneId
import java.util.*

@ExtendWith(MockitoExtension::class)
class GameResultsPublisherTest {
    private lateinit var sut: GameResultsPublisher

    @Mock
    private lateinit var gameResultRepository: GameResultRepository

    @Mock
    private lateinit var unitEventsRepository: UnitEventsRepository

    @Mock
    private lateinit var publisher: Publisher

    private val outputs = mutableMapOf<String, StringWriter>()
    private val lastModified = mutableMapOf<String, Instant>()

    private fun output(file: String) = outputs.getValue(file).toString()

    @BeforeEach
    fun setup() {
        sut = GameResultsPublisher(gameResultRepository, unitEventsRepository, publisher, Maps(), Config())

        given(publisher.globalStatsWriter(ArgumentMatchers.anyString()))
                .willAnswer { BufferedWriter(outputs.getOrPut(it.getArgument(0)) { StringWriter() }) }
        given(publisher.globalStatsLastModified(ArgumentMatchers.anyString()))
                .willAnswer { lastModified[it.getArgument(0)] }
    }

    @Test
    fun shouldRenderGamesWithWinner() {
        // GIVEN
        val botA = Bot(-1, true, null, "botA", Race.PROTOSS, "", rank = Ranking.Rank.B)
        val botB = Bot(-1, true, null, "botB", Race.TERRAN, "", rank = Ranking.Rank.S)

        given(gameResultRepository.findByTimeGreaterThan(any())).willReturn(mutableListOf(
                GameResult(UUID.randomUUID(), Instant.MIN, 1.0, false, false, "", "map", botA, Race.ZERG, botB, Race.TERRAN, botA, botB, false, false, "", 0)))

        // WHEN
        sut.handle(PreparePublish())

        // THEN
        Assertions.assertThat(output("games_24h.json.gz"))
                .isEqualTo("""{"bots":[{"name":"botA","race":"P","rank":"B","rating":2000},{"name":"botB","race":"T","rank":"S","rating":2000}],"maps":["map"],"results":[{"botA":{"botIndex":0,"race":"Z","winner":true,"loser":false,"crashed":false},"botB":{"botIndex":1,"race":"T","winner":false,"loser":true,"crashed":false},"invalidGame":false,"realTimeout":false,"frameTimeout":false,"endedAt":-31557014167219200,"mapIndex":0,"gameHash":"","frameCount":0,"gameEvents":null}]}""")
    }

    @Test
    fun shouldRenderGamesWithCrash() {
        // GIVEN
        val botA = Bot(-1, true, null, "botA", Race.RANDOM, "")
        val botB = Bot(-1, true, null, "botB", Race.ZERG, "")

        given(gameResultRepository.findByTimeGreaterThan(any())).willReturn(mutableListOf(
                GameResult(UUID.randomUUID(), Instant.MIN, 1.0, false, false, "", "map", botA, Race.TERRAN, botB, Race.PROTOSS, botA, botB, true, false, "", 0)))

        // WHEN
        sut.handle(PreparePublish())

        // THEN
        Assertions.assertThat(output("games_24h.json.gz"))
                .isEqualTo("""{"bots":[{"name":"botA","race":"R","rank":"U","rating":2000},{"name":"botB","race":"Z","rank":"U","rating":2000}],"maps":["map"],"results":[{"botA":{"botIndex":0,"race":"T","winner":true,"loser":false,"crashed":true},"botB":{"botIndex":1,"race":"P","winner":false,"loser":true,"crashed":false},"invalidGame":false,"realTimeout":false,"frameTimeout":false,"endedAt":-31557014167219200,"mapIndex":0,"gameHash":"","frameCount":0,"gameEvents":null}]}""")
    }

    @Test
    fun shouldRenderGamesWithRealtimeout() {
        // GIVEN
        val botA = Bot(-1, true, null, "botA", Race.RANDOM, "")
        val botB = Bot(-1, true, null, "botB", Race.ZERG, "")

        given(gameResultRepository.findByTimeGreaterThan(any())).willReturn(mutableListOf(
                GameResult(UUID.randomUUID(), Instant.MIN, 1.0, true, false, "", "map", botA, Race.PROTOSS, botB, Race.ZERG, null, null, false, false, "", 0)))

        // WHEN
        sut.handle(PreparePublish())

        // THEN
        Assertions.assertThat(output("games_24h.json.gz"))
                .isEqualTo("""{"bots":[{"name":"botA","race":"R","rank":"U","rating":2000},{"name":"botB","race":"Z","rank":"U","rating":2000}],"maps":["map"],"results":[{"botA":{"botIndex":0,"race":"P","winner":false,"loser":false,"crashed":false},"botB":{"botIndex":1,"race":"Z","winner":false,"loser":false,"crashed":false},"invalidGame":true,"realTimeout":true,"frameTimeout":false,"endedAt":-31557014167219200,"mapIndex":0,"gameHash":"","frameCount":0,"gameEvents":null}]}""")
    }

    @Test
    fun shouldRenderGamesWithFrametimeout() {
        // GIVEN
        val botA = Bot(-1, true, null, "botA", Race.RANDOM, "")
        val botB = Bot(-1, true, null, "botB", Race.ZERG, "")

        given(gameResultRepository.findByTimeGreaterThan(any())).willReturn(mutableListOf(
                GameResult(UUID.randomUUID(), Instant.MIN, 1.0, false, true, "", "map", botA, Race.TERRAN, botB, Race.PROTOSS, botA, botB, false, false, "", 0)))

        // WHEN
        sut.handle(PreparePublish())

        // THEN
        Assertions.assertThat(output("games_24h.json.gz"))
                .isEqualTo("""{"bots":[{"name":"botA","race":"R","rank":"U","rating":2000},{"name":"botB","race":"Z","rank":"U","rating":2000}],"maps":["map"],"results":[{"botA":{"botIndex":0,"race":"T","winner":true,"loser":false,"crashed":false},"botB":{"botIndex":1,"race":"P","winner":false,"loser":true,"crashed":false},"invalidGame":false,"realTimeout":false,"frameTimeout":true,"endedAt":-31557014167219200,"mapIndex":0,"gameHash":"","frameCount":0,"gameEvents":null}]}""")
    }

    @Test
    fun `should render game events`() {
        // GIVEN
        val botA = Bot(-1, true, null, "botA", Race.RANDOM, "")
        val botB = Bot(-1, true, null, "botB", Race.ZERG, "")

        val gameId = UUID.randomUUID()
        given(gameResultRepository.findByTimeGreaterThan(any())).willReturn(mutableListOf(
                GameResult(gameId, Instant.MIN, 1.0, false, true, "", "map", botA, Race.TERRAN, botB, Race.PROTOSS, botA, botB, false, false, "", 0)))
        given(unitEventsRepository.aggregateGameEventsWith8OrMoreEvents(any())).willReturn(
                listOf(GameEvent(gameId, UnitType.PROTOSS_CARRIER, UnitEventType.UNIT_CREATE, 10L))
        )

        // WHEN
        sut.handle(PreparePublish())

        // THEN
        Assertions.assertThat(output("games_24h.json.gz"))
                .isEqualTo("""{"bots":[{"name":"botA","race":"R","rank":"U","rating":2000},{"name":"botB","race":"Z","rank":"U","rating":2000}],"maps":["map"],"results":[{"botA":{"botIndex":0,"race":"T","winner":true,"loser":false,"crashed":false},"botB":{"botIndex":1,"race":"P","winner":false,"loser":true,"crashed":false},"invalidGame":false,"realTimeout":false,"frameTimeout":true,"endedAt":-31557014167219200,"mapIndex":0,"gameHash":"","frameCount":0,"gameEvents":[{"unit":72,"event":1,"amount":10}]}]}""")
    }

    // Block 100 starts at 100 * 12h and lands in ring slot 100 % 14 = 2.
    private val blockStart = Instant.ofEpochSecond(100 * 12 * 3600L)
    private val now = blockStart.plus(Duration.ofHours(3))

    private fun publishAt(instant: Instant) =
            sut.handle(PreparePublish(LocalDateTime.ofInstant(instant, ZoneId.systemDefault())))

    @Test
    fun `should write all 14 blocks into ring slots when none exist`() {
        // WHEN
        publishAt(now)

        // THEN
        Assertions.assertThat(outputs.keys).containsExactlyInAnyOrderElementsOf(
                (0..13).map { "games_block_$it.json.gz" } + "games_24h.json.gz")
        Assertions.assertThat(output("games_block_2.json.gz"))
                .startsWith("""{"from":${blockStart.epochSecond},"to":${blockStart.plus(Duration.ofHours(12)).epochSecond},""")
        // The oldest block (87) sits in the slot right after the current one.
        Assertions.assertThat(output("games_block_3.json.gz"))
                .startsWith("""{"from":${blockStart.minus(Duration.ofHours(13 * 12)).epochSecond},""")
    }

    @Test
    fun `should skip finished blocks written after the grace period but always rewrite the current block`() {
        // GIVEN
        (0..13).forEach { lastModified["games_block_$it.json.gz"] = now }

        // WHEN
        publishAt(now)

        // THEN
        Assertions.assertThat(outputs.keys).containsExactlyInAnyOrder("games_24h.json.gz", "games_block_2.json.gz")
    }

    @Test
    fun `should rewrite the previous block until written after the grace period`() {
        // GIVEN
        val justAfterBoundary = blockStart.plus(Duration.ofMinutes(30))
        (0..13).forEach { lastModified["games_block_$it.json.gz"] = blockStart }

        // WHEN
        publishAt(justAfterBoundary)

        // THEN
        Assertions.assertThat(outputs.keys).containsExactlyInAnyOrder("games_24h.json.gz", "games_block_1.json.gz", "games_block_2.json.gz")
    }

    @Test
    fun `should rewrite stale slots from a previous round`() {
        // GIVEN
        lastModified["games_block_3.json.gz"] = blockStart.minus(Duration.ofDays(7))
        (0..13).filter { it != 3 }.forEach { lastModified["games_block_$it.json.gz"] = now }

        // WHEN
        publishAt(now)

        // THEN
        Assertions.assertThat(outputs.keys).containsExactlyInAnyOrder("games_24h.json.gz", "games_block_2.json.gz", "games_block_3.json.gz")
    }
}
