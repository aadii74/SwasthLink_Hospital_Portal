package com.swasthlink.clinical.repository;

import com.swasthlink.clinical.domain.HealthRecord;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface HealthRecordRepository extends JpaRepository<HealthRecord, String> {

    @Query("""
            select r from HealthRecord r
            where r.hospitalId = :hospitalId
              and (:type is null or lower(r.type) = lower(cast(:type as string)))
              and (:status is null or lower(r.status) = lower(cast(:status as string)))
              and (:patientId is null or r.patientId = :patientId)
              and (:search is null
                   or lower(r.patientName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(r.title) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(r.doctor, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(r.id) like lower(concat('%', cast(:search as string), '%')))
            """)
    Page<HealthRecord> search(
            @Param("hospitalId") String hospitalId,
            @Param("search") String search,
            @Param("type") String type,
            @Param("status") String status,
            @Param("patientId") String patientId,
            Pageable pageable);

    Optional<HealthRecord> findByIdAndHospitalId(String id, String hospitalId);
}
