package com.swasthlink.consent.web.dto;

import com.swasthlink.consent.domain.RecordShare;

import java.time.LocalDate;

public record ShareResponse(
        String id,
        String recordName,
        String recordType,
        String patientId,
        String patientName,
        String sharedWith,
        String permission,
        LocalDate sharedOn,
        LocalDate expiresOn,
        String status,
        String accessToken) {

    public static ShareResponse from(RecordShare share) {
        return new ShareResponse(
                share.getId(),
                share.getRecordName(),
                share.getRecordType(),
                share.getPatientId(),
                share.getPatientName(),
                share.getSharedWith(),
                share.getPermission(),
                share.getSharedOn(),
                share.getExpiresOn(),
                share.getStatus(),
                share.getAccessToken());
    }
}
