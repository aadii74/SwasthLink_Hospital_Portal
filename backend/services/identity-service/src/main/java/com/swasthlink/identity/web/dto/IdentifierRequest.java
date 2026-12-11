package com.swasthlink.identity.web.dto;

import jakarta.validation.constraints.NotBlank;

public record IdentifierRequest(
        @NotBlank(message = "Email or phone number is required") String identifier
) {
}
