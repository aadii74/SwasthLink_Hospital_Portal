package com.swasthlink.clinical.web.dto;

import com.swasthlink.clinical.domain.HealthRecord;

import java.time.Instant;
import java.time.LocalDate;

public record HealthRecordResponse(
        String id,
        String patientId,
        String patientName,
        String type,
        String title,
        String doctor,
        LocalDate date,
        String status,
        String description,
        boolean hasDocument,
        String documentName,
        String documentContentType,
        Long documentSize,
        Instant createdAt
) {
    public static HealthRecordResponse from(HealthRecord record) {
        return new HealthRecordResponse(
                record.getId(),
                record.getPatientId(),
                record.getPatientName(),
                record.getType(),
                record.getTitle(),
                record.getDoctor(),
                record.getDate(),
                record.getStatus(),
                record.getDescription(),
                record.getDocumentPath() != null,
                record.getDocumentName(),
                record.getDocumentContentType(),
                record.getDocumentSize(),
                record.getCreatedAt()
        );
    }
}
