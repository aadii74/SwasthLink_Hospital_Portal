package com.swasthlink.clinical.repository;

import com.swasthlink.clinical.domain.LabReport;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface LabReportRepository extends JpaRepository<LabReport, String> {

    @Query("""
            select r from LabReport r
            where r.hospitalId = :hospitalId
              and (:status is null or lower(r.status) = lower(cast(:status as string)))
              and (:category is null or lower(r.category) = lower(cast(:category as string)))
              and (:patientId is null or r.patientId = :patientId)
              and (:search is null
                   or lower(r.patientName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(r.testName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(r.doctor, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(r.id) like lower(concat('%', cast(:search as string), '%')))
            """)
    Page<LabReport> search(
            @Param("hospitalId") String hospitalId,
            @Param("search") String search,
            @Param("status") String status,
            @Param("category") String category,
            @Param("patientId") String patientId,
            Pageable pageable);

    Optional<LabReport> findByIdAndHospitalId(String id, String hospitalId);
}
