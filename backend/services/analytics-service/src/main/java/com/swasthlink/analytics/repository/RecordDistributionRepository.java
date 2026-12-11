package com.swasthlink.analytics.repository;

import com.swasthlink.analytics.domain.RecordDistribution;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RecordDistributionRepository extends JpaRepository<RecordDistribution, Long> {

    List<RecordDistribution> findByHospitalIdOrderByPositionAsc(String hospitalId);

    Optional<RecordDistribution> findByHospitalIdAndLabel(String hospitalId, String label);
}
