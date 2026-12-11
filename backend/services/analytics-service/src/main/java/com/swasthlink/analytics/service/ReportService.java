package com.swasthlink.analytics.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.swasthlink.analytics.domain.AnalyticsEvent;
import com.swasthlink.analytics.domain.AnalyticsOverview;
import com.swasthlink.analytics.domain.DepartmentActivity;
import com.swasthlink.analytics.domain.RecordDistribution;
import com.swasthlink.analytics.domain.TopDiagnosis;
import com.swasthlink.analytics.repository.AnalyticsEventRepository;
import com.swasthlink.analytics.repository.AnalyticsOverviewRepository;
import com.swasthlink.analytics.repository.DepartmentActivityRepository;
import com.swasthlink.analytics.repository.MonthlyVisitRepository;
import com.swasthlink.analytics.repository.RecordDistributionRepository;
import com.swasthlink.analytics.repository.TopDiagnosisRepository;
import com.swasthlink.analytics.web.dto.DepartmentResponse;
import com.swasthlink.analytics.web.dto.DiagnosisResponse;
import com.swasthlink.analytics.web.dto.DistributionResponse;
import com.swasthlink.analytics.web.dto.EventResponse;
import com.swasthlink.analytics.web.dto.MonthlyVisitResponse;
import com.swasthlink.analytics.web.dto.OverviewResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class ReportService {

    private final AnalyticsOverviewRepository overviewRepository;
    private final MonthlyVisitRepository monthlyVisitRepository;
    private final RecordDistributionRepository distributionRepository;
    private final DepartmentActivityRepository departmentRepository;
    private final TopDiagnosisRepository diagnosisRepository;
    private final AnalyticsEventRepository eventRepository;
    private final ObjectMapper objectMapper;

    public ReportService(
            AnalyticsOverviewRepository overviewRepository,
            MonthlyVisitRepository monthlyVisitRepository,
            RecordDistributionRepository distributionRepository,
            DepartmentActivityRepository departmentRepository,
            TopDiagnosisRepository diagnosisRepository,
            AnalyticsEventRepository eventRepository,
            ObjectMapper objectMapper) {
        this.overviewRepository = overviewRepository;
        this.monthlyVisitRepository = monthlyVisitRepository;
        this.distributionRepository = distributionRepository;
        this.departmentRepository = departmentRepository;
        this.diagnosisRepository = diagnosisRepository;
        this.eventRepository = eventRepository;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public OverviewResponse overview(String hospitalId) {
        AnalyticsOverview overview = overviewRepository.findById(hospitalId)
                .orElseGet(() -> AnalyticsOverview.empty(hospitalId));

        return OverviewResponse.from(overview);
    }

    @Transactional(readOnly = true)
    public List<MonthlyVisitResponse> visits(String hospitalId) {
        return monthlyVisitRepository.findByHospitalIdOrderByPositionAsc(hospitalId).stream()
                .map(visit -> new MonthlyVisitResponse(visit.getMonth(), visit.getVisits()))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DistributionResponse> distribution(String hospitalId) {
        List<RecordDistribution> slices = distributionRepository.findByHospitalIdOrderByPositionAsc(hospitalId);

        long total = slices.stream().mapToLong(RecordDistribution::getCount).sum();

        return slices.stream()
                .map(slice -> new DistributionResponse(
                        slice.getLabel(),
                        slice.getCount(),
                        total == 0 ? 0 : (int) Math.round(slice.getCount() * 100.0 / total),
                        slice.getColor()))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DepartmentResponse> departments(String hospitalId) {
        return departmentRepository.findByHospitalIdOrderByPositionAsc(hospitalId).stream()
                .map(this::toDepartment)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DiagnosisResponse> diagnoses(String hospitalId) {
        List<TopDiagnosis> diagnoses = diagnosisRepository.findByHospitalIdOrderByPositionAsc(hospitalId);

        int max = diagnoses.stream().mapToInt(TopDiagnosis::getCount).max().orElse(0);

        return diagnoses.stream()
                .map(diagnosis -> new DiagnosisResponse(
                        diagnosis.getName(),
                        diagnosis.getCount(),
                        max == 0 ? 0 : Math.max(1, (int) Math.round(diagnosis.getCount() * 100.0 / max))))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<EventResponse> events(String hospitalId) {
        return eventRepository.findTop50ByHospitalIdOrderByOccurredAtDesc(hospitalId).stream()
                .map(this::toEvent)
                .toList();
    }

    private DepartmentResponse toDepartment(DepartmentActivity activity) {
        String trend = (activity.getTrend() >= 0 ? "+" : "")
                + String.format(Locale.US, "%.1f%%", activity.getTrend());

        return new DepartmentResponse(
                activity.getName(),
                activity.getDoctors(),
                activity.getPatients(),
                activity.getPrescriptions(),
                trend,
                activity.getTrend() >= 0);
    }

    private EventResponse toEvent(AnalyticsEvent event) {
        Map<String, Object> data = Map.of();

        if (event.getPayload() != null && !event.getPayload().isBlank()) {
            try {
                data = objectMapper.readValue(event.getPayload(), new TypeReference<Map<String, Object>>() {
                });
            } catch (Exception ignored) {
                data = Map.of();
            }
        }

        return new EventResponse(
                event.getId(),
                event.getEventId(),
                event.getType(),
                event.getHospitalId(),
                event.getOccurredAt(),
                event.getConsumedAt(),
                data);
    }
}
