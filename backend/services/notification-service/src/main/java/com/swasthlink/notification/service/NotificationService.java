package com.swasthlink.notification.service;

import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.notification.domain.Notification;
import com.swasthlink.notification.repository.NotificationRepository;
import com.swasthlink.notification.web.dto.NotificationResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.Set;

@Service
public class NotificationService {

    private static final Set<String> TYPES = Set.of("request", "record", "prescription", "system", "alert");

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @Transactional(readOnly = true)
    public PageResponse<NotificationResponse> list(
            String hospitalId,
            String filter,
            int page,
            int size) {

        Boolean unread = null;
        String type = null;

        if (filter != null && !filter.isBlank() && !"all".equalsIgnoreCase(filter)) {
            if ("unread".equalsIgnoreCase(filter)) {
                unread = Boolean.TRUE;
            } else {
                String normalized = filter.trim().toLowerCase();
                if (!TYPES.contains(normalized)) {
                    throw new BadRequestException("Unknown notification filter: " + filter);
                }
                type = normalized;
            }
        }

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<Notification> result = notificationRepository.search(
                hospitalId,
                unread,
                type,
                PageRequest.of(safePage, safeSize, Sort.by("createdAt").descending()));

        return PageResponse.of(
                result.getContent().stream().map(NotificationResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional(readOnly = true)
    public long unreadCount(String hospitalId) {
        return notificationRepository.countByHospitalIdAndUnreadTrue(hospitalId);
    }

    @Transactional
    public NotificationResponse markRead(String hospitalId, Long id) {
        Notification notification = notificationRepository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Notification not found"));

        notification.setUnread(false);
        notificationRepository.save(notification);

        return NotificationResponse.from(notification);
    }

    @Transactional
    public int markAllRead(String hospitalId) {
        return notificationRepository.markAllRead(hospitalId);
    }

    @Transactional
    public void fromEvent(DomainEvent event) {
        if (event == null || event.hospitalId() == null || event.hospitalId().isBlank()) {
            return;
        }

        MappedNotification mapped = map(event);

        if (mapped == null) {
            return;
        }

        Notification notification = new Notification();
        notification.setHospitalId(event.hospitalId());
        notification.setType(mapped.type());
        notification.setTitle(mapped.title());
        notification.setDescription(mapped.description());
        notification.setUnread(true);
        notification.setCreatedAt(event.occurredAt() == null ? null : event.occurredAt());

        notificationRepository.save(notification);
    }

    private MappedNotification map(DomainEvent event) {
        Map<String, Object> data = event.data() == null ? Map.of() : event.data();

        return switch (event.type()) {
            case "permission.requested" -> new MappedNotification(
                    "request",
                    "New permission request",
                    str(data, "requester") + " has requested " + str(data, "accessType")
                            + " access to " + str(data, "patientName") + "'s records.");
            case "permission.approved" -> new MappedNotification(
                    "request",
                    "Permission request approved",
                    str(data, "requester") + "'s request for " + str(data, "patientName")
                            + " has been approved.");
            case "permission.rejected" -> new MappedNotification(
                    "request",
                    "Permission request rejected",
                    str(data, "requester") + "'s request for " + str(data, "patientName")
                            + " has been rejected.");
            case "record.shared" -> new MappedNotification(
                    "record",
                    "Record shared successfully",
                    str(data, "recordName") + " for " + str(data, "patientName")
                            + " was shared with " + str(data, "sharedWith") + ".");
            case "record.share-revoked" -> new MappedNotification(
                    "record",
                    "Record access revoked",
                    str(data, "recordName") + " access for " + str(data, "sharedWith")
                            + " has been revoked.");
            case "prescription.created" -> new MappedNotification(
                    "prescription",
                    "New prescription created",
                    str(data, "doctor") + " created prescription " + str(data, "prescriptionId")
                            + " for " + str(data, "patientName") + ".");
            case "lab-report.created" -> new MappedNotification(
                    "record",
                    "Lab report ready",
                    str(data, "testName") + " report for " + str(data, "patientName")
                            + " is now available for review.");
            case "imaging-report.created" -> new MappedNotification(
                    "record",
                    "Imaging report ready",
                    str(data, "scanName") + " report for " + str(data, "patientName")
                            + " is now available for review.");
            case "health-record.created" -> new MappedNotification(
                    "record",
                    "New health record added",
                    str(data, "title") + " was added to " + str(data, "patientName")
                            + "'s health records.");
            case "patient.created" -> new MappedNotification(
                    "system",
                    "New patient registered",
                    str(data, "name") + " (" + str(data, "patientId")
                            + ") was registered successfully at your hospital.");
            case "doctor.created" -> new MappedNotification(
                    "system",
                    "New doctor added",
                    str(data, "name") + " joined the " + str(data, "department") + " department.");
            case "hospital.registered" -> new MappedNotification(
                    "system",
                    "Hospital registered",
                    "A new hospital registered on SwasthLink.");
            case "hospital.verified" -> new MappedNotification(
                    "system",
                    "Hospital verified",
                    "Your hospital profile has been verified.");
            default -> new MappedNotification(
                    "system",
                    "Platform update",
                    "Event " + event.type() + " was processed.");
        };
    }

    private String str(Map<String, Object> data, String key) {
        Object value = data.get(key);
        return value == null ? "" : String.valueOf(value);
    }

    private record MappedNotification(String type, String title, String description) {
    }
}
