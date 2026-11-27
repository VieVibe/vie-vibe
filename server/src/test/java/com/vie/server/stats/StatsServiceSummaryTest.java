package com.vie.server.stats;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class StatsServiceSummaryTest {

    @Autowired
    StatsService service;

    @Autowired
    PageViewRepository repo;

    @Test
    void aggregatesTotalsAndTrend() {
        service.track("/articles/a", "https://www.baidu.com/", "1.1.1.1");
        service.track("/articles/a", null, "2.2.2.2");
        service.track("/articles/b", null, "1.1.1.1");

        Summary s = service.summary();
        assertThat(s.totalPv()).isEqualTo(3);
        assertThat(s.totalUv()).isEqualTo(2);
        assertThat(s.todayPv()).isEqualTo(3);
        assertThat(s.trend()).hasSize(30);
        assertThat(s.topPages().get(0).path()).isEqualTo("/articles/a");
        assertThat(s.topPages().get(0).pv()).isEqualTo(2);
        assertThat(s.sources()).anyMatch(c -> c.source().equals("baidu") && c.pv() == 1);
        assertThat(s.sources()).anyMatch(c -> c.source().equals("direct") && c.pv() == 2);
    }

    @Test
    void summaryIsCached() {
        service.track("/x", null, "9.9.9.9");
        Summary first = service.summary();
        Summary second = service.summary();
        assertThat(second).isSameAs(first);

        service.track("/y", null, "9.9.9.9");
        assertThat(service.summary().totalPv()).isEqualTo(2);
    }

    @Test
    void includesLegacyRowsInTotalsButKeepsTrendOnCalendarDays() {
        LocalDate today = LocalDate.now();
        PageView old = new PageView();
        old.setPath("/older");
        old.setIpHash("historical-hash");
        old.setCreatedAt(today.minusDays(30).atStartOfDay());
        repo.save(old);

        PageView firstDay = new PageView();
        firstDay.setPath("/first-day");
        firstDay.setIpHash("historical-hash");
        firstDay.setSource("direct");
        firstDay.setCreatedAt(today.minusDays(29).atStartOfDay());
        repo.save(firstDay);

        Summary s = service.summary();
        assertThat(s.totalPv()).isEqualTo(2);
        assertThat(s.totalUv()).isEqualTo(1);
        assertThat(s.todayPv()).isZero();
        assertThat(s.trend().get(0)).isEqualTo(new Summary.DayPoint(today.minusDays(29).toString(), 1, 1));
        assertThat(s.sources()).containsExactly(new Summary.SourceCount("direct", 2));
    }
}
