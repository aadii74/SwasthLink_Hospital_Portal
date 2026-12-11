package com.swasthlink.common.events;

import com.swasthlink.common.core.events.EventPublisher;
import org.springframework.amqp.core.ExchangeBuilder;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.boot.autoconfigure.amqp.RabbitAutoConfiguration;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;

@AutoConfiguration(after = RabbitAutoConfiguration.class)
@EnableConfigurationProperties(EventProperties.class)
public class EventAutoConfiguration {

    @Bean
    @ConditionalOnProperty(prefix = "swasthlink.events", name = "enabled", havingValue = "true")
    public TopicExchange swasthlinkEventExchange(EventProperties properties) {
        return ExchangeBuilder.topicExchange(properties.getExchange()).durable(true).build();
    }

    @Bean
    @ConditionalOnProperty(prefix = "swasthlink.events", name = "enabled", havingValue = "true")
    @ConditionalOnMissingBean(MessageConverter.class)
    public MessageConverter jsonMessageConverter() {
        return new Jackson2JsonMessageConverter();
    }

    @Bean
    @ConditionalOnProperty(prefix = "swasthlink.events", name = "enabled", havingValue = "true")
    @ConditionalOnMissingBean(EventPublisher.class)
    public EventPublisher rabbitEventPublisher(RabbitTemplate rabbitTemplate, EventProperties properties) {
        return new RabbitEventPublisher(rabbitTemplate, properties.getExchange());
    }

    @Bean
    @ConditionalOnMissingBean(EventPublisher.class)
    public EventPublisher noopEventPublisher() {
        return new NoopEventPublisher();
    }
}
