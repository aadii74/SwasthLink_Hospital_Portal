package com.swasthlink.directory.repository;

import com.swasthlink.directory.domain.Doctor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface DoctorRepository extends JpaRepository<Doctor, String> {

    @Query("""
            select d from Doctor d
            where d.hospitalId = :hospitalId
              and (:status is null or lower(d.status) = lower(cast(:status as string)))
              and (:department is null or lower(d.department) = lower(cast(:department as string)))
              and (:search is null
                   or lower(d.name) like lower(concat('%', cast(:search as string), '%'))
                   or lower(d.id) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(d.specialization, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(d.department, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(d.email, '')) like lower(concat('%', cast(:search as string), '%')))
            """)
    Page<Doctor> search(
            @Param("hospitalId") String hospitalId,
            @Param("search") String search,
            @Param("department") String department,
            @Param("status") String status,
            Pageable pageable);

    Optional<Doctor> findByIdAndHospitalId(String id, String hospitalId);

    long countByHospitalId(String hospitalId);

    long countByHospitalIdAndStatusIgnoreCase(String hospitalId, String status);

    @Query("""
            select count(distinct d.department) from Doctor d
            where d.hospitalId = :hospitalId and d.department is not null
            """)
    long countDepartments(@Param("hospitalId") String hospitalId);
}
