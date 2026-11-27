package com.vie.server.stats;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api")
public class StatsController {

    private final StatsService stats;
    private final String statsKey;
    private final String statsCredentials;
    private final KeyGuard keyGuard = new KeyGuard();

    public StatsController(StatsService stats, @Value("${app.stats-key}") String statsKey) {
        this.stats = stats;
        this.statsKey = statsKey;
        this.statsCredentials = HttpHeaders.encodeBasicAuth("vie", statsKey, StandardCharsets.UTF_8);
    }

    @PostMapping("/track")
    public ResponseEntity<Void> track(@RequestBody TrackRequest req, HttpServletRequest http) {
        stats.track(req.path(), req.referrer(), clientIp(http));
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/stats/summary")
    public ResponseEntity<Summary> summary(@RequestHeader(name = HttpHeaders.AUTHORIZATION, required = false) String authorization,
                                           @RequestParam(required = false) String key,
                                           HttpServletRequest http) {
        if (statsKey.isBlank()) return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).build();
        String ip = clientIp(http);
        if (keyGuard.isBanned(ip)) return ResponseEntity.status(429).build();
        boolean authorized = authorization == null ? statsKey.equals(key)
                : authorization.regionMatches(true, 0, "Basic ", 0, 6) && statsCredentials.equals(authorization.substring(6));
        if (!authorized) {
            keyGuard.onFailure(ip);
            return ResponseEntity.status(401).build();
        }
        keyGuard.onSuccess(ip);
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(stats.summary());
    }

    private String clientIp(HttpServletRequest req) {
        String xff = req.getHeader("X-Forwarded-For");
        return xff != null ? xff.split(",")[0].trim() : req.getRemoteAddr();
    }
}
