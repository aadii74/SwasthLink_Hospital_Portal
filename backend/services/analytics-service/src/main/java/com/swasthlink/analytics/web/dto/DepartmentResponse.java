package com.swasthlink.analytics.web.dto;

public record DepartmentResponse(
        String name,
        int doctors,
        int patients,
        int prescriptions,
        String trend,
        boolean positive) {
}
