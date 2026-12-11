package com.swasthlink.directory.web.dto;

import com.swasthlink.directory.domain.Patient;

import java.time.Instant;
import java.time.LocalDate;

public record PatientResponse(
        String id,
        String name,
        String firstName,
        String lastName,
        String phone,
        String email,
        String gender,
        String bloodGroup,
        LocalDate dateOfBirth,
        String address,
        LocalDate registrationDate,
        String status,
        String allergies,
        String medicalConditions,
        String emergencyContactName,
        String emergencyContactPhone,
        Instant createdAt
) {
    public static PatientResponse from(Patient patient) {
        String[] parts = splitName(patient.getName());

        return new PatientResponse(
                patient.getId(),
                patient.getName(),
                parts[0],
                parts[1],
                patient.getPhone(),
                patient.getEmail(),
                patient.getGender(),
                patient.getBloodGroup(),
                patient.getDateOfBirth(),
                patient.getAddress(),
                patient.getRegistrationDate(),
                patient.getStatus(),
                patient.getAllergies(),
                patient.getMedicalConditions(),
                patient.getEmergencyContactName(),
                patient.getEmergencyContactPhone(),
                patient.getCreatedAt()
        );
    }

    static String[] splitName(String name) {
        if (name == null || name.isBlank()) {
            return new String[]{"", ""};
        }

        String[] tokens = name.trim().split("\\s+", 2);
        return new String[]{tokens[0], tokens.length > 1 ? tokens[1] : ""};
    }
}
