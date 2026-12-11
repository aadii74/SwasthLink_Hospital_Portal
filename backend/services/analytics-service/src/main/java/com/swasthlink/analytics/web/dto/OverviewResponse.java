package com.swasthlink.analytics.web.dto;

import com.swasthlink.analytics.domain.AnalyticsOverview;

import java.time.Instant;

public record OverviewResponse(
        long totalPatients,
        long activeDoctors,
        long prescriptions,
        long healthRecords,
        long labReports,
        long imagingReports,
        Instant updatedAt) {

    public static OverviewResponse from(AnalyticsOverview overview) {
        return new OverviewResponse(
                overview.getTotalPatients(),
                overview.getActiveDoctors(),
                overview.getPrescriptions(),
                overview.getHealthRecords(),
                overview.getLabReports(),
                overview.getImagingReports(),
                overview.getUpdatedAt());
    }
}
