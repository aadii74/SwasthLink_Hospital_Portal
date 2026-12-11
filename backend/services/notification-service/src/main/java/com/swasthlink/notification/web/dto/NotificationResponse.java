package com.swasthlink.notification.web.dto;

import com.swasthlink.notification.domain.Notification;

import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;

public record NotificationResponse(
        Long id,
        String type,
        String title,
        String description,
        String time,
        boolean unread,
        Instant createdAt) {

    private static final DateTimeFormatter DATE_FORMAT =
            DateTimeFormatter.ofPattern("dd MMM yyyy").withZone(ZoneOffset.UTC);

    public static NotificationResponse from(Notification notification) {
        return new NotificationResponse(
                notification.getId(),
                notification.getType(),
                notification.getTitle(),
                notification.getDescription(),
                relativeTime(notification.getCreatedAt()),
                notification.isUnread(),
                notification.getCreatedAt());
    }

    private static String relativeTime(Instant createdAt) {
        if (createdAt == null) {
            return "";
        }

        Duration elapsed = Duration.between(createdAt, Instant.now());

        if (elapsed.isNegative() || elapsed.toMinutes() < 1) {
            return "just now";
        }

        if (elapsed.toMinutes() < 60) {
            long minutes = elapsed.toMinutes();
            return minutes + (minutes == 1 ? " minute ago" : " minutes ago");
        }

        if (elapsed.toHours() < 24) {
            long hours = elapsed.toHours();
            return hours + (hours == 1 ? " hour ago" : " hours ago");
        }

        if (elapsed.toDays() < 7) {
            long days = elapsed.toDays();
            return days + (days == 1 ? " day ago" : " days ago");
        }

        return DATE_FORMAT.format(createdAt);
    }
}
