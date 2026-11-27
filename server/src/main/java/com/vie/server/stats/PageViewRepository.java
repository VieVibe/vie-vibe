package com.vie.server.stats;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface PageViewRepository extends JpaRepository<PageView, Long> {

    boolean existsByIpHashAndPathAndCreatedAtAfter(String ipHash, String path, LocalDateTime after);

    @Query("select count(v) as pv, count(distinct v.ipHash) as uv from PageView v")
    VisitCounts totals();

    @Query("""
            select cast(v.createdAt as LocalDate) as viewDay, count(v) as pv, count(distinct v.ipHash) as uv
            from PageView v where v.createdAt >= :since
            group by cast(v.createdAt as LocalDate)
            """)
    List<DailyCounts> dailyCounts(LocalDateTime since);

    @Query("""
            select new com.vie.server.stats.Summary$PathCount(v.path, count(v))
            from PageView v group by v.path, cast(v.path as Binary)
            order by count(v) desc, cast(v.path as Binary) asc
            """)
    List<Summary.PathCount> topPages(Pageable page);

    @Query("""
            select new com.vie.server.stats.Summary$SourceCount(coalesce(v.source, 'direct'), count(v))
            from PageView v group by coalesce(v.source, 'direct')
            order by count(v) desc, coalesce(v.source, 'direct') asc
            """)
    List<Summary.SourceCount> sourceCounts();

    interface VisitCounts {
        long getPv();
        long getUv();
    }

    interface DailyCounts extends VisitCounts {
        LocalDate getViewDay();
    }
}
