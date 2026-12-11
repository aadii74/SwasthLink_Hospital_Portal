package com.swasthlink.consent.service;

import com.swasthlink.consent.domain.AuditLog;
import com.swasthlink.consent.repository.AuditLogRepository;
import com.swasthlink.consent.web.dto.AuditLogResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public AuditLogService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    @Transactional
    public void record(String hospitalId, String actor, String action, String detail) {
        AuditLog log = new AuditLog();
        log.setHospitalId(hospitalId);
        log.setActor(actor);
        log.setAction(action);
        log.setDetail(detail);
        auditLogRepository.save(log);
    }

    @Transactional(readOnly = true)
    public List<AuditLogResponse> latest(String hospitalId) {
        return auditLogRepository.findTop100ByHospitalIdOrderByCreatedAtDesc(hospitalId)
                .stream()
                .map(AuditLogResponse::from)
                .toList();
    }
}
