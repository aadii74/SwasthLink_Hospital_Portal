package com.swasthlink.notification.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConditionalOnProperty(name = "swasthlink.events.enabled", havingValue = "true")
public class RabbitConfig {

    public static final String NOTIFICATIONS_QUEUE = "notifications.queue";

    @Bean
    public Queue notificationsQueue() {
        return QueueBuilder.durable(NOTIFICATIONS_QUEUE).build();
    }

    @Bean
    public Binding notificationsBinding(Queue notificationsQueue, TopicExchange swasthlinkEventExchange) {
        return BindingBuilder.bind(notificationsQueue).to(swasthlinkEventExchange).with("#");
    }
}
