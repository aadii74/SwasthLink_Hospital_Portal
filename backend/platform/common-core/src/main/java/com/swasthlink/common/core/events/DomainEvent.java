package com.swasthlink.common.core.events;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

public record DomainEvent(
        String eventId,
        String type,
        String hospitalId,
        Instant occurredAt,
        Map<String, Object> data
) {
    public static DomainEvent of(String type, String hospitalId, Map<String, Object> data) {
        return new DomainEvent(
                UUID.randomUUID().toString(),
                type,
                hospitalId,
                Instant.now(),
                data
        );
    }
}
