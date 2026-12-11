package com.swasthlink.identity.service;

import com.swasthlink.common.core.exception.BadRequestException;

import java.util.Locale;
import java.util.UUID;

public final class IdentitySupport {

    private static final String PASSWORD_PATTERN =
            "^(?=.*[A-Za-z])(?=.*\\d)(?=.*[^A-Za-z\\d\\s])\\S{8,}$";

    private IdentitySupport() {
    }

    public static String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase(Locale.ROOT);
    }

    public static String normalizePhone(String phone) {
        String digits = phone == null ? "" : phone.replaceAll("\\D", "");

        if (digits.length() == 10) {
            return "+91" + digits;
        }

        if (digits.length() == 11 && digits.startsWith("0")) {
            return "+91" + digits.substring(1);
        }

        if (digits.length() == 12 && digits.startsWith("91")) {
            return "+" + digits;
        }

        throw new BadRequestException("Enter a valid 10-digit mobile number");
    }

    public static String normalizeAadhaar(String aadhaar) {
        String digits = aadhaar == null ? "" : aadhaar.replaceAll("\\D", "");

        if (!digits.matches("\\d{12}")) {
            throw new BadRequestException("Please enter a valid 12-digit Aadhaar number");
        }

        return digits;
    }

    public static void requireStrongPassword(String password) {
        if (password == null || !password.matches(PASSWORD_PATTERN)) {
            throw new BadRequestException(
                    "Password must contain at least 8 characters, a letter, a number and a symbol");
        }
    }

    public static String newHospitalId() {
        return "hsp_" + UUID.randomUUID()
                .toString()
                .replace("-", "")
                .substring(0, 12);
    }
}
