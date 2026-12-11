package com.swasthlink.common.events;

import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.AmqpException;
import org.springframework.amqp.rabbit.core.RabbitTemplate;

public class RabbitEventPublisher implements EventPublisher {

    private static final Logger log = LoggerFactory.getLogger(RabbitEventPublisher.class);

    private final RabbitTemplate rabbitTemplate;
    private final String exchange;

    public RabbitEventPublisher(RabbitTemplate rabbitTemplate, String exchange) {
        this.rabbitTemplate = rabbitTemplate;
        this.exchange = exchange;
    }

    @Override
    public void publish(DomainEvent event) {
        try {
            rabbitTemplate.convertAndSend(exchange, event.type(), event, message -> {
                message.getMessageProperties().setContentType("application/json");
                return message;
            });

            log.debug("Published {} for hospital {}", event.type(), event.hospitalId());
        } catch (AmqpException exception) {
            log.warn("Failed to publish {}: {}", event.type(), exception.getMessage());
        }
    }
}
