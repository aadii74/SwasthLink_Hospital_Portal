package com.swasthlink.identity.service;

import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.ConflictException;
import com.swasthlink.common.core.exception.ForbiddenException;
import com.swasthlink.common.core.exception.UnauthorizedException;
import com.swasthlink.identity.domain.Hospital;
import com.swasthlink.identity.domain.HospitalStatus;
import com.swasthlink.identity.domain.OtpPurpose;
import com.swasthlink.identity.repository.HospitalRepository;
import com.swasthlink.identity.web.dto.RegisterRequest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;

@Service
public class HospitalAuthService {

    private final HospitalRepository hospitalRepository;
    private final PasswordEncoder passwordEncoder;
    private final OtpService otpService;
    private final AadhaarHasher aadhaarHasher;
    private final LocalFileStorage fileStorage;
    private final EventPublisher eventPublisher;

    public HospitalAuthService(
            HospitalRepository hospitalRepository,
            PasswordEncoder passwordEncoder,
            OtpService otpService,
            AadhaarHasher aadhaarHasher,
            LocalFileStorage fileStorage,
            EventPublisher eventPublisher) {
        this.hospitalRepository = hospitalRepository;
        this.passwordEncoder = passwordEncoder;
        this.otpService = otpService;
        this.aadhaarHasher = aadhaarHasher;
        this.fileStorage = fileStorage;
        this.eventPublisher = eventPublisher;
    }

    @Transactional
    public RegistrationResult register(RegisterRequest request) {
        String email = IdentitySupport.normalizeEmail(request.getEmail());
        String phone = IdentitySupport.normalizePhone(request.getPhone());
        String hfrId = request.getHfrId().trim().toUpperCase(Locale.ROOT);
        String aadhaar = IdentitySupport.normalizeAadhaar(request.getOwnerAadhaar());

        IdentitySupport.requireStrongPassword(request.getPassword());

        if (hospitalRepository.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("An account with this email address already exists");
        }

        if (hospitalRepository.existsByPhone(phone)) {
            throw new ConflictException("An account with this phone number already exists");
        }

        if (hospitalRepository.existsByHfrIdIgnoreCase(hfrId)) {
            throw new ConflictException("A hospital with this HFR ID is already registered");
        }

        String hospitalId = IdentitySupport.newHospitalId();
        String documentPath = fileStorage.store(request.getKirayanama(), "hospitals/" + hospitalId);

        Hospital hospital = new Hospital();
        hospital.setId(hospitalId);
        hospital.setHospitalName(request.getHospitalName().trim());
        hospital.setAddress(request.getAddress().trim());
        hospital.setHfrId(hfrId);
        hospital.setOwnerName(request.getOwnerName().trim());
        hospital.setOwnerAadhaarLast4(aadhaar.substring(8));
        hospital.setOwnerAadhaarHash(aadhaarHasher.hash(aadhaar));
        hospital.setEmail(email);
        hospital.setPhone(phone);
        hospital.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        hospital.setStatus(HospitalStatus.PENDING_VERIFICATION);
        hospital.setKirayanamaPath(documentPath);

        hospitalRepository.save(hospital);

        String devOtp = otpService.issue(hospital, OtpPurpose.REGISTRATION);

        eventPublisher.publish(DomainEvent.of("hospital.registered", hospital.getId(), Map.of(
                "hospitalId", hospital.getId(),
                "hospitalName", hospital.getHospitalName(),
                "email", hospital.getEmail()
        )));

        return new RegistrationResult(hospital, devOtp);
    }

    @Transactional(readOnly = true)
    public Hospital authenticate(String identifier, String password) {
        Hospital hospital = findByIdentifier(identifier)
                .orElseThrow(() -> new UnauthorizedException(
                        "Invalid email/phone number or password"));

        if (!passwordEncoder.matches(password, hospital.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email/phone number or password");
        }

        if (hospital.getStatus() == HospitalStatus.SUSPENDED) {
            throw new ForbiddenException(
                    "Your hospital account is suspended. Please contact support.");
        }

        return hospital;
    }

    @Transactional
    public Hospital verifyRegistration(String identifier, String otp) {
        Hospital hospital = findByIdentifier(identifier)
                .orElseThrow(() -> new BadRequestException(
                        "No hospital registration found for this identifier"));

        if (hospital.getStatus() == HospitalStatus.ACTIVE) {
            return hospital;
        }

        if (hospital.getStatus() == HospitalStatus.SUSPENDED) {
            throw new ForbiddenException("Your hospital account is suspended");
        }

        otpService.verify(hospital, OtpPurpose.REGISTRATION, otp);

        hospital.setStatus(HospitalStatus.ACTIVE);
        hospital.setVerifiedAt(Instant.now());
        hospitalRepository.save(hospital);

        eventPublisher.publish(DomainEvent.of("hospital.verified", hospital.getId(), Map.of(
                "hospitalId", hospital.getId(),
                "hospitalName", hospital.getHospitalName()
        )));

        return hospital;
    }

    @Transactional
    public String resendRegistrationOtp(String identifier) {
        Hospital hospital = findByIdentifier(identifier)
                .orElseThrow(() -> new BadRequestException(
                        "No hospital registration found for this identifier"));

        if (hospital.getStatus() == HospitalStatus.ACTIVE) {
            throw new BadRequestException("This hospital is already verified");
        }

        if (hospital.getStatus() == HospitalStatus.SUSPENDED) {
            throw new ForbiddenException("Your hospital account is suspended");
        }

        return otpService.issue(hospital, OtpPurpose.REGISTRATION);
    }

    @Transactional
    public String requestPasswordReset(String identifier) {
        Optional<Hospital> hospital = findByIdentifier(identifier);

        if (hospital.isEmpty()) {
            return null;
        }

        return otpService.issue(hospital.get(), OtpPurpose.PASSWORD_RESET);
    }

    @Transactional
    public void resetPassword(String identifier, String otp, String newPassword) {
        IdentitySupport.requireStrongPassword(newPassword);

        Hospital hospital = findByIdentifier(identifier)
                .orElseThrow(() -> new BadRequestException(
                        "No password reset request found for this identifier"));

        otpService.verify(hospital, OtpPurpose.PASSWORD_RESET, otp);

        hospital.setPasswordHash(passwordEncoder.encode(newPassword));
        hospitalRepository.save(hospital);
    }

    private Optional<Hospital> findByIdentifier(String identifier) {
        if (identifier == null || identifier.isBlank()) {
            return Optional.empty();
        }

        String normalized = identifier.trim();

        if (normalized.contains("@")) {
            return hospitalRepository.findByEmailIgnoreCase(IdentitySupport.normalizeEmail(normalized));
        }

        try {
            return hospitalRepository.findByPhone(IdentitySupport.normalizePhone(normalized));
        } catch (BadRequestException exception) {
            return Optional.empty();
        }
    }

    public record RegistrationResult(Hospital hospital, String devOtp) {
    }
}
