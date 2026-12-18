package org.bytekeeper.ctr.scbw

import org.assertj.core.api.Assertions.assertThat
import org.junit.jupiter.api.Test
import tools.jackson.module.kotlin.jacksonObjectMapper
import tools.jackson.module.kotlin.readValue

class ResultJsonTest {
    private val mapper = jacksonObjectMapper()

    @Test
    fun `should read result of realtime timeout`() {
        val result = mapper.readValue<ResultJson>(
            """{"bots": ["A", "B"], "is_crashed": null, "is_gametime_outed": null, "is_realtime_outed": true,
                "game_time": 1.5, "winner": null, "loser": null}"""
        )

        assertThat(result.is_realtime_outed).isTrue()
        assertThat(result.is_crashed).isNull()
        assertThat(result.is_gametime_outed).isNull()
    }

    @Test
    fun `should read result of crash`() {
        val result = mapper.readValue<ResultJson>(
            """{"bots": ["A", "B"], "is_crashed": true, "is_gametime_outed": null, "is_realtime_outed": false,
                "game_time": 1.5, "winner": null, "loser": null}"""
        )

        assertThat(result.is_crashed).isTrue()
        assertThat(result.is_gametime_outed).isNull()
    }
}
