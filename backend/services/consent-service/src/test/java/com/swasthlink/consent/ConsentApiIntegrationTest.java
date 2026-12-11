package com.swasthlink.consent;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.swasthlink.common.core.auth.JwtService;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.time.LocalDate;
import java.util.Map;

import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class ConsentApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void listsAndFiltersPermissionRequests() throws Exception {
        mockMvc.perform(get("/api/permission-requests").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(6));

        mockMvc.perform(get("/api/permission-requests")
                        .param("status", "Pending")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(4));

        mockMvc.perform(get("/api/permission-requests")
                        .param("search", "Rahul")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].id").value("REQ001"));
    }

    @Test
    void approvesPendingRequestAndRejectsSecondResponse() throws Exception {
        mockMvc.perform(post("/api/permission-requests/REQ001/approve")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Approved"));

        mockMvc.perform(post("/api/permission-requests/REQ001/reject")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isConflict());

        mockMvc.perform(get("/api/audit-logs").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].action", hasItem("Permission approved")));
    }

    @Test
    void createsAndRevokesShare() throws Exception {
        MvcResult created = mockMvc.perform(post("/api/shares")
                        .cookie(cookie("hsp_demo_001"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "recordName": "CBC Report",
                                  "recordType": "Lab Report",
                                  "patientId": "PAT001",
                                  "patientName": "Rahul Sharma",
                                  "sharedWith": "Apollo Hospital",
                                  "permission": "View Only",
                                  "expiresOn": "%s"
                                }
                                """.formatted(LocalDate.now().plusDays(10))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("Active"))
                .andExpect(jsonPath("$.accessToken").isNotEmpty())
                .andReturn();

        JsonNode body = objectMapper.readTree(created.getResponse().getContentAsString());
        String id = body.get("id").asText();

        mockMvc.perform(post("/api/shares/{id}/revoke", id).cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Revoked"));

        mockMvc.perform(post("/api/shares/{id}/revoke", id).cookie(cookie("hsp_demo_001")))
                .andExpect(status().isConflict());
    }

    @Test
    void isolatesHospitals() throws Exception {
        mockMvc.perform(get("/api/permission-requests/REQ001").cookie(cookie("hsp_other_001")))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/permission-requests").cookie(cookie("hsp_other_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(0));

        mockMvc.perform(get("/api/shares").cookie(cookie("hsp_other_001")))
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
