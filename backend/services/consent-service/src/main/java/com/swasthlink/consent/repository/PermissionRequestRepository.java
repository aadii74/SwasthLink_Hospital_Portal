package com.swasthlink.consent.repository;

import com.swasthlink.consent.domain.PermissionRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface PermissionRequestRepository extends JpaRepository<PermissionRequest, String> {

    @Query("""
            select r from PermissionRequest r
            where r.hospitalId = :hospitalId
              and (:status is null or lower(r.status) = lower(cast(:status as string)))
              and (:accessType is null or lower(r.accessType) = lower(cast(:accessType as string)))
              and (:search is null
                   or lower(r.requester) like lower(concat('%', cast(:search as string), '%'))
                   or lower(r.patientName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(coalesce(r.patientId, '')) like lower(concat('%', cast(:search as string), '%'))
                   or lower(r.id) like lower(concat('%', cast(:search as string), '%')))
            """)
    Page<PermissionRequest> search(
            @Param("hospitalId") String hospitalId,
            @Param("search") String search,
            @Param("status") String status,
            @Param("accessType") String accessType,
            Pageable pageable);

    Optional<PermissionRequest> findByIdAndHospitalId(String id, String hospitalId);
}
