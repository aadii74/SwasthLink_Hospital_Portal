package com.swasthlink.clinical.web.dto;

import com.swasthlink.clinical.domain.ImagingReport;

import java.time.Instant;
import java.time.LocalDate;

public record ImagingReportResponse(
        String id,
        String patientId,
        String patientName,
        String scanName,
        String modality,
        String bodyPart,
        String doctor,
        LocalDate date,
        String status,
        String findings,
        boolean hasAttachment,
        String attachmentName,
        String attachmentContentType,
        Long attachmentSize,
        Instant createdAt
) {
    public static ImagingReportResponse from(ImagingReport report) {
        return new ImagingReportResponse(
                report.getId(),
                report.getPatientId(),
                report.getPatientName(),
                report.getScanName(),
                report.getModality(),
                report.getBodyPart(),
                report.getDoctor(),
                report.getDate(),
                report.getStatus(),
                report.getFindings(),
                report.getAttachmentPath() != null,
                report.getAttachmentName(),
                report.getAttachmentContentType(),
                report.getAttachmentSize(),
                report.getCreatedAt()
        );
    }
}
