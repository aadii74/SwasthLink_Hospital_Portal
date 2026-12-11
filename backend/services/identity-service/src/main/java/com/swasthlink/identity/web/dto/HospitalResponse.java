package com.swasthlink.identity.web.dto;

import com.swasthlink.identity.domain.Hospital;

import java.time.Instant;

public record HospitalResponse(
        String id,
        String name,
        String hospitalName,
        String hfrId,
        String email,
        String phone,
        String website,
        String address,
        String about,
        String status,
        String logoUrl,
        String ownerName,
        String ownerAadhaarLast4,
        Instant createdAt,
        Instant verifiedAt
) {
    public static HospitalResponse from(Hospital hospital) {
        return new HospitalResponse(
                hospital.getId(),
                hospital.getHospitalName(),
                hospital.getHospitalName(),
                hospital.getHfrId(),
                hospital.getEmail(),
                hospital.getPhone(),
                hospital.getWebsite(),
                hospital.getAddress(),
                hospital.getAbout(),
                hospital.getStatus().name(),
                hospital.getLogoUrl(),
                hospital.getOwnerName(),
                hospital.getOwnerAadhaarLast4(),
                hospital.getCreatedAt(),
                hospital.getVerifiedAt()
        );
    }
}
