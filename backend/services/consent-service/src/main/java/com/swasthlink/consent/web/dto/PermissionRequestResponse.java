package com.swasthlink.consent.web.dto;

import com.swasthlink.consent.domain.PermissionRequest;

import java.time.LocalDate;

public record PermissionRequestResponse(
        String id,
        String requester,
        String requesterDoctor,
        String patientName,
        String patientId,
        String accessType,
        String records,
        LocalDate requestedOn,
        String requestedAt,
        String status) {

    public static PermissionRequestResponse from(PermissionRequest request) {
        return new PermissionRequestResponse(
                request.getId(),
                request.getRequester(),
                request.getRequesterDoctor(),
                request.getPatientName(),
                request.getPatientId(),
                request.getAccessType(),
                request.getRecords(),
                request.getRequestedOn(),
                request.getRequestedAt(),
                request.getStatus());
    }
}
