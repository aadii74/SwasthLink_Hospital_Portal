package com.swasthlink.notification.seed;

import com.swasthlink.notification.domain.Notification;
import com.swasthlink.notification.repository.NotificationRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.Instant;

@Component
@ConditionalOnProperty(name = "swasthlink.demo.enabled", havingValue = "true", matchIfMissing = true)
public class DemoNotificationSeeder implements ApplicationRunner {

    private static final String DEMO_HOSPITAL_ID = "hsp_demo_001";

    private final NotificationRepository notificationRepository;

    public DemoNotificationSeeder(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (notificationRepository.count() > 0) {
            return;
        }

        seed("request", "New permission request",
                "Apollo Hospital has requested emergency access to 2 health records of Rahul Kumar (PAT001).",
                Duration.ofMinutes(5), true);
        seed("record", "Lab report ready",
                "The Complete Blood Count report for Rahul Kumar (PAT001) is now available for review.",
                Duration.ofMinutes(20), true);
        seed("prescription", "New prescription created",
                "Dr. Amit Sharma created prescription PRE001 for Rahul Kumar (PAT001).",
                Duration.ofHours(1), true);
        seed("system", "New patient registered",
                "Anjali Singh (PAT006) was registered successfully at your hospital.",
                Duration.ofHours(2), false);
        seed("record", "Record shared successfully",
                "MRI Scan - Brain for Anjali Gupta (PAT002) was shared with Max Healthcare.",
                Duration.ofHours(5), false);
        seed("request", "Permission request approved",
                "Your request for Vikram Singh (PAT001) has been approved by Medanta Medicity.",
                Duration.ofDays(1), false);
        seed("alert", "Lab report pending review",
                "Lipid Profile report for Sneha Reddy (PAT005) is awaiting review.",
                Duration.ofDays(2), false);
        seed("system", "SwasthLink platform update",
                "Scheduled maintenance will take place this weekend. No downtime is expected.",
                Duration.ofDays(3), false);
    }

    private void seed(String type, String title, String description, Duration age, boolean unread) {
        Notification notification = new Notification();
        notification.setHospitalId(DEMO_HOSPITAL_ID);
        notification.setType(type);
        notification.setTitle(title);
        notification.setDescription(description);
        notification.setUnread(unread);
        notification.setCreatedAt(Instant.now().minus(age));
        notificationRepository.save(notification);
    }
}
