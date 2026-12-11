package com.swasthlink.identity;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthFlowIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void demoLoginSetsCookieAndAuthorizesProfile() throws Exception {
        MvcResult login = mockMvc.perform(post("/api/hospital/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"identifier":"demo@citycarehospital.com","password":"Demo@123"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACTIVE"))
                .andExpect(jsonPath("$.hospitalId").value("hsp_demo_001"))
                .andReturn();

        String token = extractToken(login);

        mockMvc.perform(get("/api/hospitals/me").cookie(new Cookie("access_token", token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("demo@citycarehospital.com"))
                .andExpect(jsonPath("$.name").value("City Care Hospital"));
    }

    @Test
    void registrationVerificationAndLoginFlow() throws Exception {
        String email = "newhospital@example.com";

        MockMultipartFile document = new MockMultipartFile(
                "kirayanama",
                "lease.pdf",
                MediaType.APPLICATION_PDF_VALUE,
                "dummy lease agreement".getBytes());

        MvcResult registration = mockMvc.perform(multipart("/api/hospital/register")
                        .file(document)
                        .param("hospitalName", "New Life Hospital")
                        .param("address", "12, Mall Road, Dehradun")
                        .param("hfrId", "HFR-NEW-001")
                        .param("ownerName", "Asha Nair")
                        .param("ownerAadhaar", "123456789012")
                        .param("email", email)
                        .param("phone", "+919000000001")
                        .param("password", "Strong@123"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("PENDING_VERIFICATION"))
                .andReturn();

        JsonNode body = objectMapper.readTree(registration.getResponse().getContentAsString());
        String otp = body.get("devOtp").asText();
        assertThat(otp).hasSize(6);

        mockMvc.perform(post("/api/hospital/otp/verify")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                new OtpBody(email, otp))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACTIVE"));

        mockMvc.perform(post("/api/hospital/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"identifier":"newhospital@example.com","password":"Strong@123"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACTIVE"));
    }

    @Test
    void protectedEndpointsRejectAnonymousRequests() throws Exception {
        mockMvc.perform(get("/api/hospitals/me"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Authentication required"));
    }

    private String extractToken(MvcResult result) {
        String setCookie = result.getResponse().getHeader("Set-Cookie");
        assertThat(setCookie).isNotNull();

        String value = setCookie.substring("access_token=".length());
        return value.substring(0, value.indexOf(';'));
    }

    private record OtpBody(String identifier, String otp) {
    }
}
