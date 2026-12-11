package com.swasthlink.analytics.repository;

import com.swasthlink.analytics.domain.TopDiagnosis;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TopDiagnosisRepository extends JpaRepository<TopDiagnosis, Long> {

    List<TopDiagnosis> findByHospitalIdOrderByPositionAsc(String hospitalId);
}
