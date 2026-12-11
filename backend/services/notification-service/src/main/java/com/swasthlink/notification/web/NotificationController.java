package com.swasthlink.notification.web;

import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.common.web.security.AuthAttributes;
import com.swasthlink.notification.service.NotificationService;
import com.swasthlink.notification.web.dto.NotificationResponse;
import com.swasthlink.notification.web.dto.UnreadCountResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public PageResponse<NotificationResponse> list(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestParam(defaultValue = "all") String filter,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {

        return notificationService.list(hospitalId, filter, page, size);
    }

    @GetMapping("/unread-count")
    public UnreadCountResponse unreadCount(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {

        return new UnreadCountResponse(notificationService.unreadCount(hospitalId));
    }

    @PatchMapping("/{id}/read")
    public NotificationResponse markRead(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable Long id) {

        return notificationService.markRead(hospitalId, id);
    }

    @PostMapping("/read-all")
    public Map<String, Integer> markAllRead(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {

        return Map.of("updated", notificationService.markAllRead(hospitalId));
    }
}
