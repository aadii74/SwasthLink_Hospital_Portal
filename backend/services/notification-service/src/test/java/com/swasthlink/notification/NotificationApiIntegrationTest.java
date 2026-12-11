package com.swasthlink.notification;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.swasthlink.common.core.auth.JwtService;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class NotificationApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void listsNotificationsAndAppliesFilters() throws Exception {
        mockMvc.perform(get("/api/notifications").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(8))
                .andExpect(jsonPath("$.content[0].time").isNotEmpty());

        mockMvc.perform(get("/api/notifications")
                        .param("filter", "unread")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(3));

        mockMvc.perform(get("/api/notifications")
                        .param("filter", "request")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(2));

        mockMvc.perform(get("/api/notifications")
                        .param("filter", "bogus")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isBadRequest());
    }

    @Test
    void marksSingleNotificationRead() throws Exception {
        mockMvc.perform(get("/api/notifications/unread-count").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.unread").value(3));

        String body = mockMvc.perform(get("/api/notifications")
                        .param("filter", "unread")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();

        String firstId = objectMapper.readTree(body).get("content").get(0).get("id").asText();

        mockMvc.perform(patch("/api/notifications/{id}/read", firstId).cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.unread").value(false));

        mockMvc.perform(get("/api/notifications/unread-count").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.unread").value(2));
    }

    @Test
    void marksAllNotificationsRead() throws Exception {
        mockMvc.perform(post("/api/notifications/read-all").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.updated").value(3));

        mockMvc.perform(get("/api/notifications/unread-count").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.unread").value(0));
    }

    @Test
    void isolatesHospitals() throws Exception {
        mockMvc.perform(get("/api/notifications").cookie(cookie("hsp_other_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(0));

        mockMvc.perform(patch("/api/notifications/1/read").cookie(cookie("hsp_other_001")))
                .andExpect(status().isNotFound());
    }

    private Cookie cookie(String hospitalId) {
        String token = jwtService.generate(
                hospitalId,
                "HOSPITAL_ADMIN",
                Map.of("hospitalName", "Test Hospital", "email", "test@example.com"));

        return new Cookie("access_token", token);
    }
}
