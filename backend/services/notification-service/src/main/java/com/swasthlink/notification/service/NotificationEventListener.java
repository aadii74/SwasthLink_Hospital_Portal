package com.swasthlink.notification.service;

import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.notification.config.RabbitConfig;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class NotificationEventListener {

    private final NotificationService notificationService;

    public NotificationEventListener(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @RabbitListener(queues = RabbitConfig.NOTIFICATIONS_QUEUE)
    public void onDomainEvent(DomainEvent event) {
        notificationService.fromEvent(event);
    }
}
