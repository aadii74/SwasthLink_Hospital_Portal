package com.swasthlink.common.core.events;

public interface EventPublisher {

    void publish(DomainEvent event);
}
