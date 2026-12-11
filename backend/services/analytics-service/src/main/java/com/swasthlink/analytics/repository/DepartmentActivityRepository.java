package com.swasthlink.analytics.repository;

import com.swasthlink.analytics.domain.DepartmentActivity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DepartmentActivityRepository extends JpaRepository<DepartmentActivity, Long> {

    List<DepartmentActivity> findByHospitalIdOrderByPositionAsc(String hospitalId);
}
