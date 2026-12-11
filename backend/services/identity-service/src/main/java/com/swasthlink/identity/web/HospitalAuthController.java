package com.swasthlink.identity.web;

import com.swasthlink.common.core.auth.JwtService;
import com.swasthlink.common.web.security.JwtAuthProperties;
import com.swasthlink.identity.config.AuthCookieProperties;
import com.swasthlink.identity.domain.Hospital;
import com.swasthlink.identity.domain.HospitalStatus;
import com.swasthlink.identity.service.HospitalAuthService;
import com.swasthlink.identity.web.dto.IdentifierRequest;
import com.swasthlink.identity.web.dto.LoginRequest;
import com.swasthlink.identity.web.dto.OtpVerifyRequest;
import com.swasthlink.identity.web.dto.RegisterRequest;
import com.swasthlink.identity.web.dto.ResetPasswordRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/hospital")
public class HospitalAuthController {

    private final HospitalAuthService authService;
    private final JwtService jwtService;
    private final JwtAuthProperties jwtProperties;
    private final AuthCookieProperties cookieProperties;

    public HospitalAuthController(
            HospitalAuthService authService,
            JwtService jwtService,
            JwtAuthProperties jwtProperties,
            AuthCookieProperties cookieProperties) {
        this.authService = authService;
        this.jwtService = jwtService;
        this.jwtProperties = jwtProperties;
        this.cookieProperties = cookieProperties;
    }

    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, Object>> register(@Valid RegisterRequest request) {
        HospitalAuthService.RegistrationResult result = authService.register(request);
        Hospital hospital = result.hospital();

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("message", "Hospital registered successfully. Please verify the OTP sent to your email.");
        body.put("hospitalId", hospital.getId());
        body.put("status", hospital.getStatus().name());
        body.put("otpSent", true);

        if (result.devOtp() != null) {
            body.put("devOtp", result.devOtp());
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletResponse response) {

        Hospital hospital = authService.authenticate(request.identifier(), request.password());

        if (hospital.getStatus() == HospitalStatus.PENDING_VERIFICATION) {
            return ResponseEntity.ok(Map.of(
                    "status", "PENDING_VERIFICATION",
                    "message", "Your hospital registration is pending verification"
            ));
        }

        String token = jwtService.generate(
                hospital.getId(),
                "HOSPITAL_ADMIN",
                Map.of(
                        "hospitalName", hospital.getHospitalName(),
                        "email", hospital.getEmail()
                ));

        response.addHeader(HttpHeaders.SET_COOKIE, buildCookie(
                token,
                Duration.ofMinutes(jwtProperties.getTokenTtlMinutes())).toString());

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", hospital.getStatus().name());
        body.put("hospitalId", hospital.getId());
        body.put("hospitalName", hospital.getHospitalName());
        body.put("email", hospital.getEmail());
        body.put("message", "Login successful");

        return ResponseEntity.ok(body);
    }

    @PostMapping("/otp/verify")
    public ResponseEntity<Map<String, Object>> verifyOtp(@Valid @RequestBody OtpVerifyRequest request) {
        Hospital hospital = authService.verifyRegistration(request.identifier(), request.otp());

        return ResponseEntity.ok(Map.of(
                "message", "Hospital verified successfully. You can now log in.",
                "status", hospital.getStatus().name()
        ));
    }

    @PostMapping("/otp/resend")
    public ResponseEntity<Map<String, Object>> resendOtp(@Valid @RequestBody IdentifierRequest request) {
        String devOtp = authService.resendRegistrationOtp(request.identifier());

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("message", "A new verification code has been sent to your email.");
        body.put("otpSent", true);

        if (devOtp != null) {
            body.put("devOtp", devOtp);
        }

        return ResponseEntity.ok(body);
    }

    @PostMapping("/password/forgot")
    public ResponseEntity<Map<String, Object>> forgotPassword(@Valid @RequestBody IdentifierRequest request) {
        String devOtp = authService.requestPasswordReset(request.identifier());

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("message", "If the account exists, a password reset code has been sent.");

        if (devOtp != null) {
            body.put("devOtp", devOtp);
        }

        return ResponseEntity.ok(body);
    }

    @PostMapping("/password/reset")
    public ResponseEntity<Map<String, Object>> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        authService.resetPassword(request.identifier(), request.otp(), request.newPassword());

        return ResponseEntity.ok(Map.of(
                "message", "Password reset successfully. You can now log in with your new password."
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, Object>> logout(HttpServletResponse response) {
        response.addHeader(HttpHeaders.SET_COOKIE, buildCookie("", Duration.ZERO).toString());

        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }

    private ResponseCookie buildCookie(String value, Duration maxAge) {
        return ResponseCookie.from("access_token", value)
                .httpOnly(true)
                .secure(cookieProperties.isCookieSecure())
                .path("/")
                .maxAge(maxAge)
                .sameSite(cookieProperties.getCookieSameSite())
                .build();
    }
}
