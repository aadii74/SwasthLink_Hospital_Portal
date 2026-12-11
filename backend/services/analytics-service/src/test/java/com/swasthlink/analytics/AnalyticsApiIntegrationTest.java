package com.swasthlink.analytics;

import com.swasthlink.analytics.service.AnalyticsIngestService;
import com.swasthlink.common.core.auth.JwtService;
import com.swasthlink.common.core.events.DomainEvent;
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
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class AnalyticsApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AnalyticsIngestService ingestService;

    @Test
    void returnsOverviewAndChartData() throws Exception {
        mockMvc.perform(get("/api/reports/overview").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalPatients").value(1248))
                .andExpect(jsonPath("$.activeDoctors").value(48))
                .andExpect(jsonPath("$.prescriptions").value(248));

        mockMvc.perform(get("/api/reports/visits").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(6))
                .andExpect(jsonPath("$[0].value").value(420))
                .andExpect(jsonPath("$[5].value").value(540));

        mockMvc.perform(get("/api/reports/distribution").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].label").value("Prescriptions"))
                .andExpect(jsonPath("$[0].value").value(42));

        mockMvc.perform(get("/api/reports/departments").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(6))
                .andExpect(jsonPath("$[0].trend").value("+8.4%"))
                .andExpect(jsonPath("$[4].positive").value(false));

        mockMvc.perform(get("/api/reports/diagnoses").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Viral Fever"))
                .andExpect(jsonPath("$[0].width").value(100));
    }

    @Test
    void listsConsumedEvents() throws Exception {
        mockMvc.perform(get("/api/reports/events").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(8))
                .andExpect(jsonPath("$[0].eventId").isNotEmpty())
                .andExpect(jsonPath("$[0].data.patientName").isNotEmpty());
    }

    @Test
    void ingestsEventAndIgnoresDuplicates() throws Exception {
        DomainEvent event = DomainEvent.of("health-record.created", "hsp_demo_001", Map.of(
                "recordId", "REC999",
                "patientName", "Test Patient",
                "type", "Lab Report",
                "title", "Test Report",
                "status", "Verified"));

        ingestService.ingest(event);
        ingestService.ingest(event);

        mockMvc.perform(get("/api/reports/overview").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.healthRecords").value(3621));

        mockMvc.perform(get("/api/reports/distribution").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[3].label").value("Other Records"))
                .andExpect(jsonPath("$[3].count").value(17));

        mockMvc.perform(get("/api/reports/events").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(9));
    }

    @Test
    void isolatesHospitals() throws Exception {
        mockMvc.perform(get("/api/reports/overview").cookie(cookie("hsp_other_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalPatients").value(0));

        mockMvc.perform(get("/api/reports/visits").cookie(cookie("hsp_other_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));

        mockMvc.perform(get("/api/reports/events").cookie(cookie("hsp_other_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    private Cookie cookie(String hospitalId) {
        String token = jwtService.generate(
                hospitalId,
                "HOSPITAL_ADMIN",
                Map.of("hospitalName", "Test Hospital", "email", "test@example.com"));

        return new Cookie("access_token", token);
    }
}
