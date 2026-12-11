package com.swasthlink.consent.web.dto;

import com.swasthlink.consent.domain.AuditLog;

import java.time.Instant;

public record AuditLogResponse(
        Long id,
        String actor,
        String action,
        String detail,
        Instant createdAt) {

    public static AuditLogResponse from(AuditLog log) {
        return new AuditLogResponse(
                log.getId(),
                log.getActor(),
                log.getAction(),
                log.getDetail(),
                log.getCreatedAt());
    }
}
