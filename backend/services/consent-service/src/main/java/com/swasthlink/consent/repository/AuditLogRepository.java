package com.swasthlink.consent.repository;

import com.swasthlink.consent.domain.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findTop100ByHospitalIdOrderByCreatedAtDesc(String hospitalId);
}
