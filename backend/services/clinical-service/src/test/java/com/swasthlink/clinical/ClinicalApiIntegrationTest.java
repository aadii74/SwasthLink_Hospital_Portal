package com.swasthlink.clinical;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.swasthlink.common.core.auth.JwtService;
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

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ClinicalApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void listsHealthRecordsWithFilters() throws Exception {
        mockMvc.perform(get("/api/health-records").cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(5));

        mockMvc.perform(get("/api/health-records")
                        .param("status", "Verified")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(1))
                .andExpect(jsonPath("$.content[0].id").value("REC001"));
    }

    @Test
    void createsAndDeletesPrescriptionWithMedicines() throws Exception {
        MvcResult created = mockMvc.perform(post("/api/prescriptions")
                        .cookie(cookie("hsp_demo_001"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "patientId": "PAT001",
                                  "patientName": "Rahul Kumar",
                                  "patientAge": "31 years",
                                  "patientGender": "Male",
                                  "doctor": "Dr. Amit Sharma",
                                  "department": "General Medicine",
                                  "type": "General",
                                  "diagnosis": "Viral fever",
                                  "status": "Active",
                                  "medicines": [
                                    {"name": "Paracetamol 650 mg", "dosage": "1 tablet", "frequency": "Twice a day", "duration": "5 days"}
                                  ]
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.medicines.length()").value(1))
                .andReturn();

        JsonNode body = objectMapper.readTree(created.getResponse().getContentAsString());
        String id = body.get("id").asText();

        mockMvc.perform(get("/api/prescriptions/{id}", id).cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.medicines[0].name").value("Paracetamol 650 mg"));

        mockMvc.perform(delete("/api/prescriptions/{id}", id).cookie(cookie("hsp_demo_001")))
                .andExpect(status().isNoContent());
    }

    @Test
    void uploadsAndDownloadsLabReportFile() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "report.pdf",
                MediaType.APPLICATION_PDF_VALUE,
                "lab result".getBytes());

        mockMvc.perform(multipart("/api/lab-reports/LAB001/file")
                        .file(file)
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hasAttachment").value(true))
                .andExpect(jsonPath("$.attachmentName").value("report.pdf"));

        byte[] downloaded = mockMvc.perform(get("/api/lab-reports/LAB001/file")
                        .cookie(cookie("hsp_demo_001")))
                .andExpect(status().isOk())
                .andExpect(content().bytes("lab result".getBytes()))
                .andReturn()
                .getResponse()
                .getContentAsByteArray();

        assertThat(downloaded).isNotEmpty();
    }

    @Test
    void isolatesHospitals() throws Exception {
        mockMvc.perform(get("/api/health-records/REC001").cookie(cookie("hsp_other_001")))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/prescriptions").cookie(cookie("hsp_other_001")))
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
