package com.swasthlink.clinical.service;

import com.swasthlink.clinical.domain.ImagingReport;
import com.swasthlink.clinical.repository.ImagingReportRepository;
import com.swasthlink.clinical.web.dto.ImagingReportRequest;
import com.swasthlink.clinical.web.dto.ImagingReportResponse;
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
public class ImagingReportService {

    private final ImagingReportRepository repository;
    private final ClinicalFileStorage fileStorage;
    private final EventPublisher eventPublisher;

    public ImagingReportService(
            ImagingReportRepository repository,
            ClinicalFileStorage fileStorage,
            EventPublisher eventPublisher) {
        this.repository = repository;
        this.fileStorage = fileStorage;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public PageResponse<ImagingReportResponse> list(
            String hospitalId,
            String search,
            String status,
            String modality,
            int page,
            int size) {

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<ImagingReport> result = repository.search(
                hospitalId,
                blankToNull(search),
                blankToNull(status),
                blankToNull(modality),
                PageRequest.of(safePage, safeSize,
                        Sort.by("date").descending().and(Sort.by("id").descending())));

        return PageResponse.of(
                result.getContent().stream().map(ImagingReportResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional(readOnly = true)
    public ImagingReportResponse get(String hospitalId, String id) {
        return ImagingReportResponse.from(requireReport(hospitalId, id));
    }

    @Transactional
    public ImagingReportResponse create(String hospitalId, ImagingReportRequest request) {
        ImagingReport report = new ImagingReport();
        report.setId(Ids.prefixed("IMG"));
        report.setHospitalId(hospitalId);
        apply(report, request, true);

        repository.save(report);

        eventPublisher.publish(DomainEvent.of("imaging-report.created", hospitalId, Map.of(
                "reportId", report.getId(),
                "patientName", report.getPatientName(),
                "scanName", report.getScanName(),
                "status", report.getStatus()
        )));

        return ImagingReportResponse.from(report);
    }

    @Transactional
    public ImagingReportResponse update(String hospitalId, String id, ImagingReportRequest request) {
        ImagingReport report = requireReport(hospitalId, id);
        apply(report, request, false);
        repository.save(report);

        return ImagingReportResponse.from(report);
    }

    @Transactional
    public void delete(String hospitalId, String id) {
        ImagingReport report = requireReport(hospitalId, id);
        repository.delete(report);
        fileStorage.deleteQuietly(report.getAttachmentPath());
    }

    @Transactional
    public ImagingReportResponse uploadFile(String hospitalId, String id, MultipartFile file) {
        ImagingReport report = requireReport(hospitalId, id);
        String previousPath = report.getAttachmentPath();

        String path = fileStorage.store(file, "clinical/imaging-reports/" + report.getId());

        report.setAttachmentPath(path);
        report.setAttachmentName(originalName(file));
        report.setAttachmentContentType(file.getContentType());
        report.setAttachmentSize(file.getSize());

        repository.save(report);

        if (previousPath != null && !previousPath.equals(path)) {
            fileStorage.deleteQuietly(previousPath);
        }

        return ImagingReportResponse.from(report);
    }

    @Transactional(readOnly = true)
    public ImagingReport requireReport(String hospitalId, String id) {
        return repository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Imaging report not found"));
    }

    private void apply(ImagingReport report, ImagingReportRequest request, boolean creating) {
        report.setPatientName(requireText(request.getPatientName(), "Patient name is required"));
        report.setScanName(requireText(request.getScanName(), "Scan name is required"));
        report.setPatientId(trimToNull(request.getPatientId()));
        report.setModality(trimToNull(request.getModality()));
        report.setBodyPart(trimToNull(request.getBodyPart()));
        report.setDoctor(trimToNull(request.getDoctor()));
        report.setFindings(trimToNull(request.getFindings()));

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
