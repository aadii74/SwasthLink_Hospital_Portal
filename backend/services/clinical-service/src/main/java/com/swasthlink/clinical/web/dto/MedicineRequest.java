package com.swasthlink.clinical.web.dto;

public record MedicineRequest(
        String name,
        String dosage,
        String frequency,
        String duration,
        String instructions
) {
}
