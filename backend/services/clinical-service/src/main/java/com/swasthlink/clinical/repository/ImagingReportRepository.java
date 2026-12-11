package com.swasthlink.clinical.repository;

import com.swasthlink.clinical.domain.ImagingReport;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface ImagingReportRepository extends JpaRepository<ImagingReport, String> {

    @Query("""
            select r from ImagingReport r
            where r.hospitalId = :hospitalId
              and (:status is null or lower(r.status) = lower(cast(:status as string)))
              and (:modality is null or lower(r.modality) = lower(cast(:modality as string)))
              and (:search is null
                   or lower(r.patientName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(r.scanName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(r.doctor, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(r.id) like lower(concat('%', cast(:search as string), '%')))
            """)
    Page<ImagingReport> search(
            @Param("hospitalId") String hospitalId,
            @Param("search") String search,
            @Param("status") String status,
            @Param("modality") String modality,
            Pageable pageable);

    Optional<ImagingReport> findByIdAndHospitalId(String id, String hospitalId);
}
