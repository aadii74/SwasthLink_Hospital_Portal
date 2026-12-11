package com.swasthlink.clinical.web.dto;

import com.swasthlink.clinical.domain.Prescription;
import com.swasthlink.clinical.domain.PrescriptionMedicine;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

public record PrescriptionResponse(
        String id,
        String patientId,
        String patientName,
        String patientAge,
        String patientGender,
        String doctor,
        String department,
        String type,
        LocalDate date,
        LocalDate followUpDate,
        String diagnosis,
        String notes,
        String status,
        List<MedicineResponse> medicines,
        Instant createdAt
) {
    public static PrescriptionResponse from(Prescription prescription) {
        List<MedicineResponse> medicines = prescription.getMedicines().stream()
                .map(MedicineResponse::from)
                .toList();

        return new PrescriptionResponse(
                prescription.getId(),
                prescription.getPatientId(),
                prescription.getPatientName(),
                prescription.getPatientAge(),
                prescription.getPatientGender(),
                prescription.getDoctor(),
                prescription.getDepartment(),
                prescription.getType(),
                prescription.getDate(),
                prescription.getFollowUpDate(),
                prescription.getDiagnosis(),
                prescription.getNotes(),
                prescription.getStatus(),
                medicines,
                prescription.getCreatedAt()
        );
    }

    public record MedicineResponse(
            String name,
            String dosage,
            String frequency,
            String duration,
            String instructions
    ) {
        static MedicineResponse from(PrescriptionMedicine medicine) {
            return new MedicineResponse(
                    medicine.getName(),
                    medicine.getDosage(),
                    medicine.getFrequency(),
                    medicine.getDuration(),
                    medicine.getInstructions()
            );
        }
    }
}
