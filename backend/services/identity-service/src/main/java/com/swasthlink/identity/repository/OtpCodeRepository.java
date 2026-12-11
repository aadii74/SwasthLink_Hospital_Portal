package com.swasthlink.identity.repository;

import com.swasthlink.identity.domain.OtpCode;
import com.swasthlink.identity.domain.OtpPurpose;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OtpCodeRepository extends JpaRepository<OtpCode, Long> {

    Optional<OtpCode> findByHospitalIdAndPurpose(String hospitalId, OtpPurpose purpose);
}
