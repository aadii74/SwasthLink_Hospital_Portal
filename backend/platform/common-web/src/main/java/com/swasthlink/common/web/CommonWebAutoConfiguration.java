package com.swasthlink.common.web;

import com.swasthlink.common.core.auth.JwtService;
import com.swasthlink.common.web.error.GlobalExceptionHandler;
import com.swasthlink.common.web.security.JwtAuthFilter;
import com.swasthlink.common.web.security.JwtAuthProperties;
import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.core.Ordered;

import java.time.Duration;

@AutoConfiguration
@EnableConfigurationProperties(JwtAuthProperties.class)
public class CommonWebAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    public JwtService jwtService(JwtAuthProperties properties) {
        return new JwtService(
                properties.getJwtSecret(),
                Duration.ofMinutes(properties.getTokenTtlMinutes()));
    }

    @Bean
    public FilterRegistrationBean<JwtAuthFilter> jwtAuthFilterRegistration(
            JwtAuthProperties properties,
            JwtService jwtService) {

        FilterRegistrationBean<JwtAuthFilter> registration =
                new FilterRegistrationBean<>(new JwtAuthFilter(properties, jwtService));
        registration.addUrlPatterns("/*");
        registration.setOrder(Ordered.HIGHEST_PRECEDENCE + 20);

        return registration;
    }

    @Bean
    @ConditionalOnMissingBean
    public GlobalExceptionHandler globalExceptionHandler() {
        return new GlobalExceptionHandler();
    }
}
