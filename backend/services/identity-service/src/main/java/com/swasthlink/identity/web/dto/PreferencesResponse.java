package com.swasthlink.identity.web.dto;

import com.swasthlink.identity.domain.Hospital;

public record PreferencesResponse(
        boolean permissionRequests,
        boolean recordSharing,
        boolean labResults,
        boolean weeklySummary
) {
    public static PreferencesResponse from(Hospital hospital) {
        return new PreferencesResponse(
                hospital.isNotifyPermissionRequests(),
                hospital.isNotifyRecordSharing(),
                hospital.isNotifyLabResults(),
                hospital.isNotifyWeeklySummary()
        );
    }
}
