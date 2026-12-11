package com.swasthlink.directory.web.dto;

public record DoctorStats(
        long total,
        long active,
        long inactive,
        long departments
) {
}
