package com.swasthlink.consent.web.dto;

public record PermissionRequestCreate(
        String targetHospitalId,
        String patientId,
        String patientName,
        String accessType,
        String records,
        String requesterDoctor) {
}
