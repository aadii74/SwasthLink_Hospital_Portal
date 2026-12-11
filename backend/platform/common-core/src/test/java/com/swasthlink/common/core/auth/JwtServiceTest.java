package com.swasthlink.common.core.auth;

import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class JwtServiceTest {

    private static final String SECRET =
            "test-secret-key-with-more-than-32-bytes-for-hs256";

    @Test
    void generatesAndParsesToken() {
        JwtService service = new JwtService(SECRET, Duration.ofHours(1));

        String token = service.generate(
                "hsp_demo_001",
                "HOSPITAL_ADMIN",
                Map.of("hospitalName", "City Care Hospital", "email", "demo@example.com"));

        JwtClaims claims = service.parse(token);

        assertThat(claims.subject()).isEqualTo("hsp_demo_001");
        assertThat(claims.role()).isEqualTo("HOSPITAL_ADMIN");
        assertThat(claims.hospitalName()).isEqualTo("City Care Hospital");
        assertThat(claims.email()).isEqualTo("demo@example.com");
    }

    @Test
    void rejectsShortSecrets() {
        assertThatThrownBy(() -> new JwtService("short", Duration.ofHours(1)))
                .isInstanceOf(IllegalArgumentException.class);
    }
}
