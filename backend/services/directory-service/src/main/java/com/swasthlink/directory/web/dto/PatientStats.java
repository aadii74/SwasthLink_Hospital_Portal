package com.swasthlink.directory.web.dto;

public record PatientStats(
        long total,
        long active,
        long pending,
        long newThisMonth
) {
}
