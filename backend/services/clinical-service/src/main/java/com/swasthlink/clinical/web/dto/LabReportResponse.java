package com.swasthlink.clinical.web.dto;

import com.swasthlink.clinical.domain.LabReport;

import java.time.Instant;
import java.time.LocalDate;

public record LabReportResponse(
        String id,
        String patientId,
        String patientName,
        String testName,
        String category,
        String doctor,
        LocalDate date,
        String sampleType,
        String priority,
        String status,
        String result,
        boolean hasAttachment,
        String attachmentName,
        String attachmentContentType,
        Long attachmentSize,
        Instant createdAt
) {
    public static LabReportResponse from(LabReport report) {
        return new LabReportResponse(
                report.getId(),
                report.getPatientId(),
                report.getPatientName(),
                report.getTestName(),
                report.getCategory(),
                report.getDoctor(),
                report.getDate(),
                report.getSampleType(),
                report.getPriority(),
                report.getStatus(),
                report.getResult(),
                report.getAttachmentPath() != null,
                report.getAttachmentName(),
                report.getAttachmentContentType(),
                report.getAttachmentSize(),
                report.getCreatedAt()
        );
    }
}
