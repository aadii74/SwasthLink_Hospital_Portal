package com.swasthlink.consent.service;

import com.swasthlink.common.core.Ids;
import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.ConflictException;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.consent.domain.PermissionRequest;
import com.swasthlink.consent.repository.PermissionRequestRepository;
import com.swasthlink.consent.web.dto.PermissionRequestCreate;
import com.swasthlink.consent.web.dto.PermissionRequestResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.Map;

@Service
public class PermissionService {

    private static final DateTimeFormatter TIME_FORMAT =
            DateTimeFormatter.ofPattern("hh:mm a", Locale.ENGLISH);

    private final PermissionRequestRepository permissionRequestRepository;
    private final AuditLogService auditLogService;
    private final EventPublisher eventPublisher;

    public PermissionService(
            PermissionRequestRepository permissionRequestRepository,
            AuditLogService auditLogService,
            EventPublisher eventPublisher) {
        this.permissionRequestRepository = permissionRequestRepository;
        this.auditLogService = auditLogService;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public PageResponse<PermissionRequestResponse> list(
            String hospitalId,
            String search,
            String status,
            String accessType,
            int page,
            int size) {

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<PermissionRequest> result = permissionRequestRepository.search(
                hospitalId,
                blankToNull(search),
                blankToNull(status),
                blankToNull(accessType),
                PageRequest.of(safePage, safeSize, Sort.by("createdAt").descending()));

        return PageResponse.of(
                result.getContent().stream().map(PermissionRequestResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional(readOnly = true)
    public PermissionRequestResponse get(String hospitalId, String id) {
        return PermissionRequestResponse.from(require(hospitalId, id));
    }

    @Transactional
    public PermissionRequestResponse create(
            String hospitalId,
            String hospitalName,
            String email,
            PermissionRequestCreate request) {

        if (isBlank(request.accessType())) {
            throw new BadRequestException("Access type is required");
        }

        if (isBlank(request.patientName())) {
            throw new BadRequestException("Patient name is required");
        }

        String targetHospitalId = isBlank(request.targetHospitalId())
                ? hospitalId
                : request.targetHospitalId().trim();

        PermissionRequest permission = new PermissionRequest();
        permission.setId(Ids.prefixed("REQ"));
        permission.setHospitalId(targetHospitalId);
        permission.setRequesterHospitalId(hospitalId);
        permission.setRequester(hospitalName);
        permission.setRequesterDoctor(blankToNull(request.requesterDoctor()));
        permission.setPatientId(blankToNull(request.patientId()));
        permission.setPatientName(request.patientName().trim());
        permission.setAccessType(request.accessType().trim());
        permission.setRecords(blankToNull(request.records()));
        permission.setRequestedOn(LocalDate.now());
        permission.setRequestedAt(Instant.now().atZone(ZoneOffset.UTC).format(TIME_FORMAT));
        permission.setStatus("Pending");

        permissionRequestRepository.save(permission);

        auditLogService.record(
                targetHospitalId,
                actor(hospitalName, email),
                "Permission requested",
                "Record access requested for " + permission.getPatientName());

        eventPublisher.publish(DomainEvent.of("permission.requested", targetHospitalId, Map.of(
                "requestId", permission.getId(),
                "requester", permission.getRequester(),
                "patientName", permission.getPatientName(),
                "accessType", permission.getAccessType()
        )));

        return PermissionRequestResponse.from(permission);
    }

    @Transactional
    public PermissionRequestResponse approve(String hospitalId, String id, String hospitalName, String email) {
        return respond(hospitalId, id, hospitalName, email, "Approved");
    }

    @Transactional
    public PermissionRequestResponse reject(String hospitalId, String id, String hospitalName, String email) {
        return respond(hospitalId, id, hospitalName, email, "Rejected");
    }

    private PermissionRequestResponse respond(
            String hospitalId,
            String id,
            String hospitalName,
            String email,
            String status) {

        PermissionRequest permission = require(hospitalId, id);

        if (!"Pending".equalsIgnoreCase(permission.getStatus())) {
            throw new ConflictException("Permission request has already been " + permission.getStatus().toLowerCase());
        }

        permission.setStatus(status);
        permission.setRespondedAt(Instant.now());
        permissionRequestRepository.save(permission);

        auditLogService.record(
                hospitalId,
                actor(hospitalName, email),
                "Permission " + status.toLowerCase(),
                "Access for " + permission.getPatientName() + " " + status.toLowerCase());

        eventPublisher.publish(DomainEvent.of(
                "permission." + status.toLowerCase(),
                hospitalId,
                Map.of(
                        "requestId", permission.getId(),
                        "requester", permission.getRequester(),
                        "patientName", permission.getPatientName(),
                        "accessType", permission.getAccessType()
                )));

        return PermissionRequestResponse.from(permission);
    }

    private PermissionRequest require(String hospitalId, String id) {
        return permissionRequestRepository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Permission request not found"));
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
