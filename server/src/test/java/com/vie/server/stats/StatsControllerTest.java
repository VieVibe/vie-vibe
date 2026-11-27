package com.vie.server.stats;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class StatsControllerTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    PageViewRepository repo;

    @Autowired
    StatsService stats;

    @Test
    void trackReturns204AndPersists() throws Exception {
        mvc.perform(post("/api/track")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"path\":\"/articles/a\",\"referrer\":\"\"}"))
                .andExpect(status().isNoContent());
        assert repo.count() == 1;
    }

    @Test
    void summaryRequiresKey() throws Exception {
        mvc.perform(get("/api/stats/summary"))
                .andExpect(status().isUnauthorized());
        mvc.perform(get("/api/stats/summary").param("key", "wrong"))
                .andExpect(status().isUnauthorized());
        mvc.perform(get("/api/stats/summary").param("key", "test-key"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalPv").isNumber());
    }

    @Test
    void acceptsKeyInHeaderAndPreventsCaching() throws Exception {
        mvc.perform(get("/api/stats/summary").headers(basicAuth("test-key")))
                .andExpect(status().isOk())
                .andExpect(header().string("Cache-Control", "no-store"));
    }

    @Test
    void supportsUtf8KeysAndRejectsMissingConfiguration() {
        var request = new MockHttpServletRequest();
        var auth = basicAuth("口令+雪").getFirst(HttpHeaders.AUTHORIZATION);
        assertThat(new StatsController(stats, "口令+雪").summary(auth, null, request).getStatusCode())
                .isEqualTo(HttpStatus.OK);
        assertThat(new StatsController(stats, "").summary(null, "", request).getStatusCode())
                .isEqualTo(HttpStatus.SERVICE_UNAVAILABLE);
    }

    private HttpHeaders basicAuth(String key) {
        var headers = new HttpHeaders();
        headers.setBasicAuth("vie", key, StandardCharsets.UTF_8);
        return headers;
    }
}
