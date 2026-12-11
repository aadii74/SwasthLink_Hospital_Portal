package com.swasthlink.common.events;

import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class NoopEventPublisher implements EventPublisher {

    private static final Logger log = LoggerFactory.getLogger(NoopEventPublisher.class);

    @Override
    public void publish(DomainEvent event) {
        log.debug("Events disabled, dropping {}", event.type());
    }
}
