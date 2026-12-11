package com.swasthlink.clinical.web.dto;

import com.swasthlink.clinical.domain.PrescriptionMedicine;

public record MedicineResponse(
        String name,
        String dosage,
        String frequency,
        String duration,
        String instructions
) {
    public static MedicineResponse from(PrescriptionMedicine medicine) {
        return new MedicineResponse(
                medicine.getName(),
                medicine.getDosage(),
                medicine.getFrequency(),
                medicine.getDuration(),
                medicine.getInstructions()
        );
    }
}
