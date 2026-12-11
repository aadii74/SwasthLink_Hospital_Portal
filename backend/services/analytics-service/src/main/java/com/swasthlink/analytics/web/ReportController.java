package com.swasthlink.analytics.web;

import com.swasthlink.analytics.service.ReportService;
import com.swasthlink.analytics.web.dto.DepartmentResponse;
import com.swasthlink.analytics.web.dto.DiagnosisResponse;
import com.swasthlink.analytics.web.dto.DistributionResponse;
import com.swasthlink.analytics.web.dto.EventResponse;
import com.swasthlink.analytics.web.dto.MonthlyVisitResponse;
import com.swasthlink.analytics.web.dto.OverviewResponse;
import com.swasthlink.common.web.security.AuthAttributes;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/overview")
    public OverviewResponse overview(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {

        return reportService.overview(hospitalId);
    }

    @GetMapping("/visits")
    public List<MonthlyVisitResponse> visits(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {

        return reportService.visits(hospitalId);
    }

    @GetMapping("/distribution")
    public List<DistributionResponse> distribution(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {

        return reportService.distribution(hospitalId);
    }

    @GetMapping("/departments")
    public List<DepartmentResponse> departments(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {

        return reportService.departments(hospitalId);
    }

    @GetMapping("/diagnoses")
    public List<DiagnosisResponse> diagnoses(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {

        return reportService.diagnoses(hospitalId);
    }

    @GetMapping("/events")
    public List<EventResponse> events(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {

        return reportService.events(hospitalId);
    }
}
