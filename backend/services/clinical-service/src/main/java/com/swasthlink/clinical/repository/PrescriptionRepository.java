package com.swasthlink.clinical.repository;

import com.swasthlink.clinical.domain.Prescription;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface PrescriptionRepository extends JpaRepository<Prescription, String> {

    @Query("""
            select distinct p from Prescription p
            left join fetch p.medicines
            where p.id = :id and p.hospitalId = :hospitalId
            """)
    Optional<Prescription> findDetailed(@Param("id") String id, @Param("hospitalId") String hospitalId);

    @Query("""
            select p from Prescription p
            where p.hospitalId = :hospitalId
              and (:type is null or lower(p.type) = lower(cast(:type as string)))
              and (:status is null or lower(p.status) = lower(cast(:status as string)))
              and (:patientId is null or p.patientId = :patientId)
              and (:search is null
                   or lower(p.patientName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(p.doctor, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(p.diagnosis, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(p.id) like lower(concat('%', cast(:search as string), '%')))
            """)
    Page<Prescription> search(
            @Param("hospitalId") String hospitalId,
            @Param("search") String search,
            @Param("type") String type,
            @Param("status") String status,
            @Param("patientId") String patientId,
            Pageable pageable);

    Optional<Prescription> findByIdAndHospitalId(String id, String hospitalId);
}
