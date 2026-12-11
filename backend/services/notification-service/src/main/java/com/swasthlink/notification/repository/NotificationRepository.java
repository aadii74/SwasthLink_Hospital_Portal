package com.swasthlink.notification.repository;

import com.swasthlink.notification.domain.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    @Query("""
            select n from Notification n
            where n.hospitalId = :hospitalId
              and (:unread is null or n.unread = :unread)
              and (:type is null or lower(n.type) = lower(cast(:type as string)))
            """)
    Page<Notification> search(
            @Param("hospitalId") String hospitalId,
            @Param("unread") Boolean unread,
            @Param("type") String type,
            Pageable pageable);

    Optional<Notification> findByIdAndHospitalId(Long id, String hospitalId);

    long countByHospitalIdAndUnreadTrue(String hospitalId);

    @Modifying
    @Query("""
            update Notification n set n.unread = false
            where n.hospitalId = :hospitalId and n.unread = true
            """)
    int markAllRead(@Param("hospitalId") String hospitalId);
}
