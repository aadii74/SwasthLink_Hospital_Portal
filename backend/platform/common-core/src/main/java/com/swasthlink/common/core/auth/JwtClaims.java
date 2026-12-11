package com.swasthlink.common.core.auth;

import java.util.Map;

public record JwtClaims(
        String subject,
        String role,
        String hospitalName,
        String email,
        Map<String, Object> claims
) {
}
