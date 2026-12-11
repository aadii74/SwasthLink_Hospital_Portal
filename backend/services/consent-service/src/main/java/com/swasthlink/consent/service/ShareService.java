package com.swasthlink.consent.service;

import com.swasthlink.common.core.Ids;
import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.ConflictException;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.consent.domain.RecordShare;
import com.swasthlink.consent.repository.RecordShareRepository;
import com.swasthlink.consent.web.dto.ShareCreate;
import com.swasthlink.consent.web.dto.ShareResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
public class ShareService {

    private final RecordShareRepository recordShareRepository;
    private final AuditLogService auditLogService;
    private final EventPublisher eventPublisher;

    public ShareService(
            RecordShareRepository recordShareRepository,
            AuditLogService auditLogService,
            EventPublisher eventPublisher) {
        this.recordShareRepository = recordShareRepository;
        this.auditLogService = auditLogService;
        this.eventPublisher = eventPublisher;
    }

    @Transactional
    public PageResponse<ShareResponse> list(
            String hospitalId,
            String search,
            String status,
            int page,
            int size) {

        recordShareRepository.expireOutdated(hospitalId, LocalDate.now());

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<RecordShare> result = recordShareRepository.search(
                hospitalId,
                blankToNull(search),
                blankToNull(status),
                PageRequest.of(safePage, safeSize, Sort.by("createdAt").descending()));

        return PageResponse.of(
                result.getContent().stream().map(ShareResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional
    public ShareResponse get(String hospitalId, String id) {
        return ShareResponse.from(require(hospitalId, id));
    }

    @Transactional
    public ShareResponse create(String hospitalId, String hospitalName, String email, ShareCreate request) {
        if (isBlank(request.recordName())) {
            throw new BadRequestException("Record name is required");
        }

        if (isBlank(request.patientName())) {
            throw new BadRequestException("Patient name is required");
        }

        if (isBlank(request.sharedWith())) {
            throw new BadRequestException("Shared with is required");
        }

        LocalDate expiresOn = request.expiresOn() == null
                ? LocalDate.now().plusDays(30)
                : request.expiresOn();

        if (expiresOn.isBefore(LocalDate.now())) {
            throw new BadRequestException("Expiry date cannot be in the past");
        }

        RecordShare share = new RecordShare();
        share.setId(Ids.prefixed("SHR"));
        share.setHospitalId(hospitalId);
        share.setRecordName(request.recordName().trim());
        share.setRecordType(isBlank(request.recordType()) ? "Health Record" : request.recordType().trim());
        share.setPatientId(blankToNull(request.patientId()));
        share.setPatientName(request.patientName().trim());
        share.setSharedWith(request.sharedWith().trim());
        share.setPermission(isBlank(request.permission()) ? "View Only" : request.permission().trim());
        share.setSharedOn(LocalDate.now());
        share.setExpiresOn(expiresOn);
        share.setStatus("Active");
        share.setAccessToken(UUID.randomUUID().toString().replace("-", ""));

        recordShareRepository.save(share);

        auditLogService.record(
                hospitalId,
                actor(hospitalName, email),
                "Record shared",
                share.getRecordName() + " shared with " + share.getSharedWith());

        Map<String, Object> data = new HashMap<>();
        data.put("shareId", share.getId());
        data.put("recordName", share.getRecordName());
        data.put("patientName", share.getPatientName());
        data.put("sharedWith", share.getSharedWith());
        data.put("expiresOn", share.getExpiresOn().toString());

        eventPublisher.publish(DomainEvent.of("record.shared", hospitalId, data));

        return ShareResponse.from(share);
    }

    @Transactional
    public ShareResponse revoke(String hospitalId, String id, String hospitalName, String email) {
        RecordShare share = require(hospitalId, id);

        if (!"Active".equalsIgnoreCase(share.getStatus())) {
            throw new ConflictException("Only active shares can be revoked");
        }

        share.setStatus("Revoked");
        share.setRevokedAt(Instant.now());
        recordShareRepository.save(share);

        auditLogService.record(
                hospitalId,
                actor(hospitalName, email),
                "Share revoked",
                share.getRecordName() + " access revoked");

        eventPublisher.publish(DomainEvent.of("record.share-revoked", hospitalId, Map.of(
                "shareId", share.getId(),
                "recordName", share.getRecordName(),
                "sharedWith", share.getSharedWith()
        )));

        return ShareResponse.from(share);
    }

    private RecordShare require(String hospitalId, String id) {
        recordShareRepository.expireOutdated(hospitalId, LocalDate.now());

        return recordShareRepository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Share not found"));
    }

    private String actor(String hospitalName, String email) {
        return isBlank(hospitalName) ? email : hospitalName;
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
