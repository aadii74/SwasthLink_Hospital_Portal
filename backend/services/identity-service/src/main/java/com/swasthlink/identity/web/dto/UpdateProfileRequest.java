package com.swasthlink.identity.web.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        String name,
        String hospitalName,
        @Size(max = 500, message = "Address is too long") String address,
        @Email(message = "Enter a valid email address") String email,
        String phone,
        @Size(max = 255, message = "Website is too long") String website,
        @Size(max = 2000, message = "About section is too long") String about
) {
}
