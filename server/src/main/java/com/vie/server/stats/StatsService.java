package com.vie.server.stats;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicReference;

@Service
public class StatsService {

    private final PageViewRepository repo;
    private final IpHasher ipHasher;
    private final RateLimiter trackLimiter = new RateLimiter(60);
    private final AtomicReference<CachedSummary> cache = new AtomicReference<>(new CachedSummary(null, null, 0));

    private record CachedSummary(Summary summary, LocalDate date, long savedAt) {}

    public StatsService(PageViewRepository repo, IpHasher ipHasher) {
        this.repo = repo;
        this.ipHasher = ipHasher;
    }

    public boolean track(String path, String referrer, String ip) {
        if (path == null || !path.startsWith("/") || path.length() > 512) return false;
        if (!trackLimiter.allow(ip)) return false;
        String ipHash = ipHasher.hash(ip);
        LocalDateTime threshold = LocalDateTime.now().minusSeconds(30);
        if (repo.existsByIpHashAndPathAndCreatedAtAfter(ipHash, path, threshold)) return false;

        PageView v = new PageView();
        v.setPath(path);
        v.setReferrer(referrer == null ? null :
                referrer.substring(0, Math.min(referrer.length(), 512)));
        v.setSource(SourceParser.parse(referrer));
        v.setIpHash(ipHash);
        v.setCreatedAt(LocalDateTime.now());
        repo.save(v);
        cache.set(new CachedSummary(null, null, 0));
        return true;
    }

    public Summary summary() {
        LocalDate today = LocalDate.now();
        CachedSummary previous = cache.get();
        if (today.equals(previous.date()) && System.currentTimeMillis() - previous.savedAt() < 60_000) {
            return previous.summary();
        }

        LocalDate firstDay = today.minusDays(29);
        Map<LocalDate, PageViewRepository.DailyCounts> byDay = new HashMap<>();
        for (var counts : repo.dailyCounts(firstDay.atStartOfDay())) {
            byDay.put(counts.getViewDay(), counts);
        }
        List<Summary.DayPoint> trend = new ArrayList<>(30);
        for (LocalDate day = firstDay; !day.isAfter(today); day = day.plusDays(1)) {
            var counts = byDay.get(day);
            trend.add(counts == null ? new Summary.DayPoint(day.toString(), 0, 0)
                    : new Summary.DayPoint(day.toString(), counts.getPv(), counts.getUv()));
        }

        var totals = repo.totals();
        var todayCounts = trend.get(trend.size() - 1);
        Summary summary = new Summary(totals.getPv(), totals.getUv(), todayCounts.pv(), todayCounts.uv(),
                List.copyOf(trend), repo.topPages(PageRequest.of(0, 10)), repo.sourceCounts());
        cache.compareAndSet(previous, new CachedSummary(summary, today, System.currentTimeMillis()));
        return summary;
    }
}
