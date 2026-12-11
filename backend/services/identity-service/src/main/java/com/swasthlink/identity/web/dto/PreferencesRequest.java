package com.swasthlink.identity.web.dto;

public record PreferencesRequest(
        Boolean permissionRequests,
        Boolean recordSharing,
        Boolean labResults,
        Boolean weeklySummary
) {
}
