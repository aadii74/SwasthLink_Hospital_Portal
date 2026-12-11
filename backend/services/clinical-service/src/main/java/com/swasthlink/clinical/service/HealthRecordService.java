package com.swasthlink.clinical.service;

import com.swasthlink.clinical.domain.HealthRecord;
import com.swasthlink.clinical.repository.HealthRecordRepository;
import com.swasthlink.clinical.web.dto.HealthRecordRequest;
import com.swasthlink.clinical.web.dto.HealthRecordResponse;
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
public class HealthRecordService {

    private final HealthRecordRepository repository;
    private final ClinicalFileStorage fileStorage;
    private final EventPublisher eventPublisher;

    public HealthRecordService(
            HealthRecordRepository repository,
            ClinicalFileStorage fileStorage,
            EventPublisher eventPublisher) {
        this.repository = repository;
        this.fileStorage = fileStorage;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public PageResponse<HealthRecordResponse> list(
            String hospitalId,
            String search,
            String type,
            String status,
            String patientId,
            int page,
            int size) {

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<HealthRecord> result = repository.search(
                hospitalId,
                blankToNull(search),
                blankToNull(type),
                blankToNull(status),
                blankToNull(patientId),
                PageRequest.of(safePage, safeSize,
                        Sort.by("date").descending().and(Sort.by("id").descending())));

        return PageResponse.of(
                result.getContent().stream().map(HealthRecordResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional(readOnly = true)
    public HealthRecordResponse get(String hospitalId, String id) {
        return HealthRecordResponse.from(requireRecord(hospitalId, id));
    }

    @Transactional
    public HealthRecordResponse create(String hospitalId, HealthRecordRequest request) {
        HealthRecord record = new HealthRecord();
        record.setId(Ids.prefixed("REC"));
        record.setHospitalId(hospitalId);
        apply(record, request, true);

        repository.save(record);

        eventPublisher.publish(DomainEvent.of("health-record.created", hospitalId, Map.of(
                "recordId", record.getId(),
                "patientName", record.getPatientName(),
                "type", record.getType(),
                "title", record.getTitle(),
                "status", record.getStatus()
        )));

        return HealthRecordResponse.from(record);
    }

    @Transactional
    public HealthRecordResponse update(String hospitalId, String id, HealthRecordRequest request) {
        HealthRecord record = requireRecord(hospitalId, id);
        apply(record, request, false);
        repository.save(record);

        return HealthRecordResponse.from(record);
    }

    @Transactional
    public void delete(String hospitalId, String id) {
        HealthRecord record = requireRecord(hospitalId, id);
        repository.delete(record);
        fileStorage.deleteQuietly(record.getDocumentPath());
    }

    @Transactional
    public HealthRecordResponse uploadDocument(String hospitalId, String id, MultipartFile file) {
        HealthRecord record = requireRecord(hospitalId, id);
        String previousPath = record.getDocumentPath();

        String path = fileStorage.store(file, "clinical/health-records/" + record.getId());

        record.setDocumentPath(path);
        record.setDocumentName(originalName(file));
        record.setDocumentContentType(file.getContentType());
        record.setDocumentSize(file.getSize());

        repository.save(record);

        if (previousPath != null && !previousPath.equals(path)) {
            fileStorage.deleteQuietly(previousPath);
        }

        return HealthRecordResponse.from(record);
    }

    @Transactional(readOnly = true)
    public HealthRecord requireRecord(String hospitalId, String id) {
        return repository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Health record not found"));
    }

    private void apply(HealthRecord record, HealthRecordRequest request, boolean creating) {
        record.setPatientName(requireText(request.getPatientName(), "Patient name is required"));
        record.setType(requireText(request.getType(), "Record type is required"));
        record.setTitle(requireText(request.getTitle(), "Record title is required"));
        record.setPatientId(trimToNull(request.getPatientId()));
        record.setDoctor(trimToNull(request.getDoctor()));
        record.setDescription(trimToNull(request.getDescription()));

        record.setStatus(request.getStatus() == null || request.getStatus().isBlank()
                ? "Available"
                : request.getStatus().trim());

        if (request.getDate() != null) {
            record.setDate(request.getDate());
        } else if (creating) {
            record.setDate(LocalDate.now());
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
                ? "document"
                : file.getOriginalFilename();
    }
}
