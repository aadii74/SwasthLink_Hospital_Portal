package com.swasthlink.analytics.repository;

import com.swasthlink.analytics.domain.AnalyticsEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AnalyticsEventRepository extends JpaRepository<AnalyticsEvent, Long> {

    boolean existsByEventId(String eventId);

    List<AnalyticsEvent> findTop50ByHospitalIdOrderByOccurredAtDesc(String hospitalId);
}
