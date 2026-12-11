package com.swasthlink.directory.web.dto;

import com.swasthlink.directory.domain.Doctor;

import java.time.Instant;
import java.time.LocalDate;

public record DoctorResponse(
        String id,
        String name,
        String firstName,
        String lastName,
        String email,
        String phone,
        String specialization,
        String qualification,
        String department,
        Integer experience,
        String status,
        String gender,
        LocalDate dateOfBirth,
        String address,
        String registrationNumber,
        Instant createdAt
) {
    public static DoctorResponse from(Doctor doctor) {
        String[] parts = PatientResponse.splitName(doctor.getName());

        return new DoctorResponse(
                doctor.getId(),
                doctor.getName(),
                parts[0],
                parts[1],
                doctor.getEmail(),
                doctor.getPhone(),
                doctor.getSpecialization(),
                doctor.getQualification(),
                doctor.getDepartment(),
                doctor.getExperience(),
                doctor.getStatus(),
                doctor.getGender(),
                doctor.getDateOfBirth(),
                doctor.getAddress(),
                doctor.getRegistrationNumber(),
                doctor.getCreatedAt()
        );
    }
}
