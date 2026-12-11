package com.swasthlink.identity.service;

import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.ConflictException;
import com.swasthlink.identity.config.OtpProperties;
import com.swasthlink.identity.domain.Hospital;
import com.swasthlink.identity.domain.OtpCode;
import com.swasthlink.identity.domain.OtpPurpose;
import com.swasthlink.identity.repository.OtpCodeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Instant;

@Service
public class OtpService {

    private static final Logger log = LoggerFactory.getLogger(OtpService.class);

    private final OtpCodeRepository otpCodeRepository;
    private final PasswordEncoder passwordEncoder;
    private final OtpProperties properties;
    private final SecureRandom secureRandom = new SecureRandom();

    public OtpService(
            OtpCodeRepository otpCodeRepository,
            PasswordEncoder passwordEncoder,
            OtpProperties properties) {
        this.otpCodeRepository = otpCodeRepository;
        this.passwordEncoder = passwordEncoder;
        this.properties = properties;
    }

    @Transactional
    public String issue(Hospital hospital, OtpPurpose purpose) {
        Instant now = Instant.now();

        OtpCode otp = otpCodeRepository
                .findByHospitalIdAndPurpose(hospital.getId(), purpose)
                .orElseGet(OtpCode::new);

        if (otp.getId() != null
                && otp.getSentAt() != null
                && otp.getSentAt().plusSeconds(properties.getCooldownSeconds()).isAfter(now)) {
            throw new ConflictException("Please wait before requesting a new code");
        }

        String code = String.format("%06d", secureRandom.nextInt(1_000_000));

        otp.setHospitalId(hospital.getId());
        otp.setPurpose(purpose);
        otp.setCodeHash(passwordEncoder.encode(code));
        otp.setSentAt(now);
        otp.setExpiresAt(now.plusSeconds(properties.getTtlMinutes() * 60));
        otp.setAttempts(0);
        otp.setConsumed(false);

        otpCodeRepository.save(otp);

        log.info("[otp] {} code for {} is {}", purpose, hospital.getEmail(), code);

        return properties.isExpose() ? code : null;
    }

    @Transactional
    public void verify(Hospital hospital, OtpPurpose purpose, String code) {
        OtpCode otp = otpCodeRepository
                .findByHospitalIdAndPurpose(hospital.getId(), purpose)
                .orElseThrow(() -> new BadRequestException(
                        "No active verification code. Please request a new one."));

        if (otp.isConsumed()) {
            throw new BadRequestException("This verification code has already been used");
        }

        if (otp.getExpiresAt().isBefore(Instant.now())) {
            throw new BadRequestException("The verification code has expired. Please request a new one.");
        }

        if (otp.getAttempts() >= properties.getMaxAttempts()) {
            throw new BadRequestException("Too many failed attempts. Please request a new code.");
        }

        if (!passwordEncoder.matches(code, otp.getCodeHash())) {
            otp.setAttempts(otp.getAttempts() + 1);
            otpCodeRepository.save(otp);
            throw new BadRequestException("Invalid verification code");
        }

        otp.setConsumed(true);
        otpCodeRepository.save(otp);
    }
}
