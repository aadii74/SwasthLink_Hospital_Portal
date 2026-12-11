package com.swasthlink.analytics.web.dto;

import java.time.Instant;
import java.util.Map;

public record EventResponse(
        Long id,
        String eventId,
        String type,
        String hospitalId,
        Instant occurredAt,
        Instant consumedAt,
        Map<String, Object> data) {
}
