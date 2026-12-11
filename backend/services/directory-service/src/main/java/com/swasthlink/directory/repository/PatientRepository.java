package com.swasthlink.directory.repository;

import com.swasthlink.directory.domain.Patient;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, String> {

    @Query("""
            select p from Patient p
            where p.hospitalId = :hospitalId
              and (:status is null or lower(p.status) = lower(cast(:status as string)))
              and (:search is null
                   or lower(p.name) like lower(concat('%', cast(:search as string), '%'))
                   or lower(p.id) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(p.phone, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(p.email, '')) like lower(concat('%', cast(:search as string), '%')))
            """)
    Page<Patient> search(
            @Param("hospitalId") String hospitalId,
            @Param("search") String search,
            @Param("status") String status,
            Pageable pageable);

    Optional<Patient> findByIdAndHospitalId(String id, String hospitalId);

    long countByHospitalId(String hospitalId);

    long countByHospitalIdAndStatusIgnoreCase(String hospitalId, String status);

    long countByHospitalIdAndRegistrationDateGreaterThanEqual(String hospitalId, LocalDate date);
}
