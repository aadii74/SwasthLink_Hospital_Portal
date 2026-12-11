package com.swasthlink.consent.web.dto;

import java.time.LocalDate;

public record ShareCreate(
        String recordName,
        String recordType,
        String patientId,
        String patientName,
        String sharedWith,
        String permission,
        LocalDate expiresOn) {
}
