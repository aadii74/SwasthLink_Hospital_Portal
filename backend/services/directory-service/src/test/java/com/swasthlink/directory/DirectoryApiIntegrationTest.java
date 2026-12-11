package com.swasthlink.directory;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.swasthlink.common.core.auth.JwtService;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class DirectoryApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void listsSeededPatientsAndStats() throws Exception {
        mockMvc.perform(get("/api/patients").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(6))
                .andExpect(jsonPath("$.totalElements").value(6))
                .andExpect(jsonPath("$.content[0].name").isNotEmpty());

        mockMvc.perform(get("/api/patients/stats").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(6))
                .andExpect(jsonPath("$.active").value(4));
    }

    @Test
    void createsReadsAndDeletesPatient() throws Exception {
        MvcResult created = mockMvc.perform(post("/api/patients")
                        .cookie(cookie("hsp_demo_001"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Test Patient",
                                  "phone": "9000000000",
                                  "email": "test.patient@example.com",
                                  "gender": "Male",
                                  "bloodGroup": "A+",
                                  "dateOfBirth": "1990-01-01",
                                  "address": "Dehradun",
                                  "status": "Active"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNotEmpty())
                .andReturn();

        JsonNode body = objectMapper.readTree(created.getResponse().getContentAsString());
        String id = body.get("id").asText();
        assertThat(id).startsWith("PAT-");

        mockMvc.perform(get("/api/patients/{id}", id).cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Test Patient"));

        mockMvc.perform(delete("/api/patients/{id}", id).cookie(cookie("hsp_demo_001")))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/patients/{id}", id).cookie(cookie("hsp_demo_001")))
                .andExpect(status().isNotFound());
    }

    @Test
    void isolatesHospitals() throws Exception {
        mockMvc.perform(get("/api/patients/PAT001").cookie(cookie("hsp_other_001")))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/patients").cookie(cookie("hsp_other_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(0));
    }

    private Cookie cookie(String hospitalId) {
        String token = jwtService.generate(
                hospitalId,
                "HOSPITAL_ADMIN",
                Map.of("hospitalName", "Test Hospital", "email", "test@example.com"));

        return new Cookie("access_token", token);
    }
}
