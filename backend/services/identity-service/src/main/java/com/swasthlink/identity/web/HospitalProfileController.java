package com.swasthlink.identity.web;

import com.swasthlink.common.web.security.AuthAttributes;
import com.swasthlink.identity.service.HospitalProfileService;
import com.swasthlink.identity.web.dto.ChangePasswordRequest;
import com.swasthlink.identity.web.dto.HospitalResponse;
import com.swasthlink.identity.web.dto.PreferencesRequest;
import com.swasthlink.identity.web.dto.PreferencesResponse;
import com.swasthlink.identity.web.dto.UpdateProfileRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/hospitals/me")
public class HospitalProfileController {

    private final HospitalProfileService profileService;

    public HospitalProfileController(HospitalProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    public ResponseEntity<HospitalResponse> getProfile(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {
        return ResponseEntity.ok(profileService.getProfile(hospitalId));
    }

    @PutMapping
    public ResponseEntity<HospitalResponse> updateProfile(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @Valid @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(profileService.updateProfile(hospitalId, request));
    }

    @PostMapping("/password")
    public ResponseEntity<Void> changePassword(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @Valid @RequestBody ChangePasswordRequest request) {
        profileService.changePassword(hospitalId, request);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/preferences")
    public ResponseEntity<PreferencesResponse> getPreferences(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {
        return ResponseEntity.ok(profileService.getPreferences(hospitalId));
    }

    @PutMapping("/preferences")
    public ResponseEntity<PreferencesResponse> updatePreferences(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestBody PreferencesRequest request) {
        return ResponseEntity.ok(profileService.updatePreferences(hospitalId, request));
    }
}
