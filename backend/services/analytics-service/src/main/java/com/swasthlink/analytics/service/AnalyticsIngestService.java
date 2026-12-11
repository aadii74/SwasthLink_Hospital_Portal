package com.swasthlink.analytics.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.swasthlink.analytics.domain.AnalyticsEvent;
import com.swasthlink.analytics.domain.AnalyticsOverview;
import com.swasthlink.analytics.domain.RecordDistribution;
import com.swasthlink.analytics.repository.AnalyticsEventRepository;
import com.swasthlink.analytics.repository.AnalyticsOverviewRepository;
import com.swasthlink.analytics.repository.RecordDistributionRepository;
import com.swasthlink.common.core.events.DomainEvent;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class AnalyticsIngestService {

    private final AnalyticsEventRepository eventRepository;
    private final AnalyticsOverviewRepository overviewRepository;
    private final RecordDistributionRepository distributionRepository;
    private final ObjectMapper objectMapper;

    public AnalyticsIngestService(
            AnalyticsEventRepository eventRepository,
            AnalyticsOverviewRepository overviewRepository,
            RecordDistributionRepository distributionRepository,
            ObjectMapper objectMapper) {
        this.eventRepository = eventRepository;
        this.overviewRepository = overviewRepository;
        this.distributionRepository = distributionRepository;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public void ingest(DomainEvent event) {
        if (event == null || event.eventId() == null || event.hospitalId() == null) {
            return;
        }

        if (eventRepository.existsByEventId(event.eventId())) {
            return;
        }

        AnalyticsEvent stored = new AnalyticsEvent();
        stored.setEventId(event.eventId());
        stored.setType(event.type());
        stored.setHospitalId(event.hospitalId());
        stored.setOccurredAt(event.occurredAt() == null ? Instant.now() : event.occurredAt());
        stored.setConsumedAt(Instant.now());
        stored.setPayload(writePayload(event));
        eventRepository.save(stored);

        AnalyticsOverview overview = overviewRepository.findById(event.hospitalId())
                .orElseGet(() -> AnalyticsOverview.empty(event.hospitalId()));

        switch (event.type()) {
            case "patient.created" -> overview.setTotalPatients(overview.getTotalPatients() + 1);
            case "doctor.created" -> overview.setActiveDoctors(overview.getActiveDoctors() + 1);
            case "prescription.created" -> {
                overview.setPrescriptions(overview.getPrescriptions() + 1);
                incrementDistribution(event.hospitalId(), "Prescriptions", "bg-blue-500", 0);
            }
            case "health-record.created" -> {
                overview.setHealthRecords(overview.getHealthRecords() + 1);
                incrementDistribution(event.hospitalId(), "Other Records", "bg-orange-500", 3);
            }
            case "lab-report.created" -> {
                overview.setLabReports(overview.getLabReports() + 1);
                incrementDistribution(event.hospitalId(), "Lab Reports", "bg-green-500", 1);
            }
            case "imaging-report.created" -> {
                overview.setImagingReports(overview.getImagingReports() + 1);
                incrementDistribution(event.hospitalId(), "Imaging Reports", "bg-purple-500", 2);
            }
            default -> {
            }
        }

        overview.setUpdatedAt(Instant.now());
        overviewRepository.save(overview);
    }

    private void incrementDistribution(String hospitalId, String label, String color, int position) {
        RecordDistribution slice = distributionRepository
                .findByHospitalIdAndLabel(hospitalId, label)
                .orElseGet(() -> {
                    RecordDistribution created = new RecordDistribution();
                    created.setHospitalId(hospitalId);
                    created.setLabel(label);
                    created.setColor(color);
                    created.setPosition(position);
                    return created;
                });

        slice.setCount(slice.getCount() + 1);
        distributionRepository.save(slice);
    }

    private String writePayload(DomainEvent event) {
        try {
            return objectMapper.writeValueAsString(event.data() == null ? java.util.Map.of() : event.data());
        } catch (Exception exception) {
            return "{}";
        }
    }
}
