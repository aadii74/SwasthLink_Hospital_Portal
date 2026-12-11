package com.swasthlink.clinical.service;

import com.swasthlink.clinical.domain.LabReport;
import com.swasthlink.clinical.repository.LabReportRepository;
import com.swasthlink.clinical.web.dto.LabReportRequest;
import com.swasthlink.clinical.web.dto.LabReportResponse;
import com.swasthlink.common.core.Ids;
import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.common.core.web.PageResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.Map;

@Service
public class LabReportService {

    private final LabReportRepository repository;
    private final ClinicalFileStorage fileStorage;
    private final EventPublisher eventPublisher;

    public LabReportService(
            LabReportRepository repository,
            ClinicalFileStorage fileStorage,
            EventPublisher eventPublisher) {
        this.repository = repository;
        this.fileStorage = fileStorage;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public PageResponse<LabReportResponse> list(
            String hospitalId,
            String search,
            String status,
            String category,
            String patientId,
            int page,
            int size) {

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<LabReport> result = repository.search(
                hospitalId,
                blankToNull(search),
                blankToNull(status),
                blankToNull(category),
                blankToNull(patientId),
                PageRequest.of(safePage, safeSize,
                        Sort.by("date").descending().and(Sort.by("id").descending())));

        return PageResponse.of(
                result.getContent().stream().map(LabReportResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional(readOnly = true)
    public LabReportResponse get(String hospitalId, String id) {
        return LabReportResponse.from(requireReport(hospitalId, id));
    }

    @Transactional
    public LabReportResponse create(String hospitalId, LabReportRequest request) {
        LabReport report = new LabReport();
        report.setId(Ids.prefixed("LAB"));
        report.setHospitalId(hospitalId);
        apply(report, request, true);

        repository.save(report);

        eventPublisher.publish(DomainEvent.of("lab-report.created", hospitalId, Map.of(
                "reportId", report.getId(),
                "patientName", report.getPatientName(),
                "testName", report.getTestName(),
                "status", report.getStatus()
        )));

        return LabReportResponse.from(report);
    }

    @Transactional
    public LabReportResponse update(String hospitalId, String id, LabReportRequest request) {
        LabReport report = requireReport(hospitalId, id);
        apply(report, request, false);
        repository.save(report);

        return LabReportResponse.from(report);
    }

    @Transactional
    public void delete(String hospitalId, String id) {
        LabReport report = requireReport(hospitalId, id);
        repository.delete(report);
        fileStorage.deleteQuietly(report.getAttachmentPath());
    }

    @Transactional
    public LabReportResponse uploadFile(String hospitalId, String id, MultipartFile file) {
        LabReport report = requireReport(hospitalId, id);
        String previousPath = report.getAttachmentPath();

        String path = fileStorage.store(file, "clinical/lab-reports/" + report.getId());

        report.setAttachmentPath(path);
        report.setAttachmentName(originalName(file));
        report.setAttachmentContentType(file.getContentType());
        report.setAttachmentSize(file.getSize());

        repository.save(report);

        if (previousPath != null && !previousPath.equals(path)) {
            fileStorage.deleteQuietly(previousPath);
        }

        return LabReportResponse.from(report);
    }

    @Transactional(readOnly = true)
    public LabReport requireReport(String hospitalId, String id) {
        return repository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Lab report not found"));
    }

    private void apply(LabReport report, LabReportRequest request, boolean creating) {
        report.setPatientName(requireText(request.getPatientName(), "Patient name is required"));
        report.setTestName(requireText(request.getTestName(), "Test name is required"));
        report.setPatientId(trimToNull(request.getPatientId()));
        report.setCategory(trimToNull(request.getCategory()));
        report.setDoctor(trimToNull(request.getDoctor()));
        report.setSampleType(trimToNull(request.getSampleType()));
        report.setPriority(trimToNull(request.getPriority()));
        report.setResult(trimToNull(request.getResult()));

        report.setStatus(request.getStatus() == null || request.getStatus().isBlank()
                ? "Pending"
                : request.getStatus().trim());

        if (request.getDate() != null) {
            report.setDate(request.getDate());
        } else if (creating) {
            report.setDate(LocalDate.now());
        }
    }

    private String requireText(String value, String message) {
        if (value == null || value.isBlank()) {
            throw new BadRequestException(message);
        }

        return value.trim();
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private String originalName(MultipartFile file) {
        return file.getOriginalFilename() == null || file.getOriginalFilename().isBlank()
                ? "file"
                : file.getOriginalFilename();
    }
}
