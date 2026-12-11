package com.swasthlink.analytics.service;

import com.swasthlink.analytics.config.RabbitConfig;
import com.swasthlink.common.core.events.DomainEvent;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class AnalyticsEventListener {

    private final AnalyticsIngestService ingestService;

    public AnalyticsEventListener(AnalyticsIngestService ingestService) {
        this.ingestService = ingestService;
    }

    @RabbitListener(queues = RabbitConfig.ANALYTICS_QUEUE)
    public void onDomainEvent(DomainEvent event) {
        ingestService.ingest(event);
    }
}
