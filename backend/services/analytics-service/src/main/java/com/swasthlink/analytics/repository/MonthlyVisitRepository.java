package com.swasthlink.analytics.repository;

import com.swasthlink.analytics.domain.MonthlyVisit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MonthlyVisitRepository extends JpaRepository<MonthlyVisit, Long> {

    List<MonthlyVisit> findByHospitalIdOrderByPositionAsc(String hospitalId);
}
