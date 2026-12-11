package com.swasthlink.consent.repository;

import com.swasthlink.consent.domain.RecordShare;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.Optional;

public interface RecordShareRepository extends JpaRepository<RecordShare, String> {

    @Query("""
            select s from RecordShare s
            where s.hospitalId = :hospitalId
              and (:status is null or lower(s.status) = lower(cast(:status as string)))
              and (:search is null
                   or lower(s.recordName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(s.patientName) like lower(concat('%', cast(:search as string), '%'))
                   or lower(s.sharedWith) like lower(concat('%', cast(:search as string), '%'))
                   or lower(s.id) like lower(concat('%', cast(:search as string), '%')))
            """)
    Page<RecordShare> search(
            @Param("hospitalId") String hospitalId,
            @Param("search") String search,
            @Param("status") String status,
            Pageable pageable);

    Optional<RecordShare> findByIdAndHospitalId(String id, String hospitalId);

    @Modifying
    @Query("""
            update RecordShare s set s.status = 'Expired'
            where s.hospitalId = :hospitalId and s.status = 'Active' and s.expiresOn < :today
            """)
    int expireOutdated(@Param("hospitalId") String hospitalId, @Param("today") LocalDate today);
}
