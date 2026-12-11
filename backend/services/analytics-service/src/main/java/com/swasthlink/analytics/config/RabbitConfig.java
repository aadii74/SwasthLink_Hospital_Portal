package com.swasthlink.analytics.config;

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

    public static final String ANALYTICS_QUEUE = "analytics.queue";

    @Bean
    public Queue analyticsQueue() {
        return QueueBuilder.durable(ANALYTICS_QUEUE).build();
    }

    @Bean
    public Binding analyticsBinding(Queue analyticsQueue, TopicExchange swasthlinkEventExchange) {
        return BindingBuilder.bind(analyticsQueue).to(swasthlinkEventExchange).with("#");
    }
}
