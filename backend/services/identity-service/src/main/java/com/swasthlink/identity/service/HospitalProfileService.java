package com.swasthlink.identity.service;

import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.ConflictException;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.identity.domain.Hospital;
import com.swasthlink.identity.repository.HospitalRepository;
import com.swasthlink.identity.web.dto.ChangePasswordRequest;
import com.swasthlink.identity.web.dto.HospitalResponse;
import com.swasthlink.identity.web.dto.PreferencesRequest;
import com.swasthlink.identity.web.dto.PreferencesResponse;
import com.swasthlink.identity.web.dto.UpdateProfileRequest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class HospitalProfileService {

    private final HospitalRepository hospitalRepository;
    private final PasswordEncoder passwordEncoder;

    public HospitalProfileService(
            HospitalRepository hospitalRepository,
            PasswordEncoder passwordEncoder) {
        this.hospitalRepository = hospitalRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public HospitalResponse getProfile(String hospitalId) {
        return HospitalResponse.from(requireHospital(hospitalId));
    }

    @Transactional
    public HospitalResponse updateProfile(String hospitalId, UpdateProfileRequest request) {
        Hospital hospital = requireHospital(hospitalId);

        String name = firstNonBlank(request.name(), request.hospitalName());

        if (name != null) {
            hospital.setHospitalName(name);
        }

        if (request.address() != null) {
            hospital.setAddress(request.address().trim());
        }

        if (request.website() != null) {
            hospital.setWebsite(request.website().trim());
        }

        if (request.about() != null) {
            hospital.setAbout(request.about().trim());
        }

        if (request.email() != null && !request.email().isBlank()) {
            String email = IdentitySupport.normalizeEmail(request.email());

            if (!email.equalsIgnoreCase(hospital.getEmail())
                    && hospitalRepository.existsByEmailIgnoreCase(email)) {
                throw new ConflictException("An account with this email address already exists");
            }

            hospital.setEmail(email);
        }

        if (request.phone() != null && !request.phone().isBlank()) {
            String phone = IdentitySupport.normalizePhone(request.phone());

            if (!phone.equals(hospital.getPhone()) && hospitalRepository.existsByPhone(phone)) {
                throw new ConflictException("An account with this phone number already exists");
            }

            hospital.setPhone(phone);
        }

        hospitalRepository.save(hospital);

        return HospitalResponse.from(hospital);
    }

    @Transactional
    public void changePassword(String hospitalId, ChangePasswordRequest request) {
        Hospital hospital = requireHospital(hospitalId);

        if (!passwordEncoder.matches(request.currentPassword(), hospital.getPasswordHash())) {
            throw new BadRequestException("Current password is incorrect");
        }

        IdentitySupport.requireStrongPassword(request.newPassword());

        if (passwordEncoder.matches(request.newPassword(), hospital.getPasswordHash())) {
            throw new BadRequestException("New password must be different from the current password");
        }

        hospital.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        hospitalRepository.save(hospital);
    }

    @Transactional(readOnly = true)
    public PreferencesResponse getPreferences(String hospitalId) {
        return PreferencesResponse.from(requireHospital(hospitalId));
    }

    @Transactional
    public PreferencesResponse updatePreferences(String hospitalId, PreferencesRequest request) {
        Hospital hospital = requireHospital(hospitalId);

        if (request.permissionRequests() != null) {
            hospital.setNotifyPermissionRequests(request.permissionRequests());
        }

        if (request.recordSharing() != null) {
            hospital.setNotifyRecordSharing(request.recordSharing());
        }

        if (request.labResults() != null) {
            hospital.setNotifyLabResults(request.labResults());
        }

        if (request.weeklySummary() != null) {
            hospital.setNotifyWeeklySummary(request.weeklySummary());
        }

        hospitalRepository.save(hospital);

        return PreferencesResponse.from(hospital);
    }

    private Hospital requireHospital(String hospitalId) {
        return hospitalRepository.findById(hospitalId)
                .orElseThrow(() -> new NotFoundException("Hospital not found"));
    }

    private String firstNonBlank(String first, String second) {
        if (first != null && !first.isBlank()) {
            return first.trim();
        }

        if (second != null && !second.isBlank()) {
            return second.trim();
        }

        return null;
    }
}
