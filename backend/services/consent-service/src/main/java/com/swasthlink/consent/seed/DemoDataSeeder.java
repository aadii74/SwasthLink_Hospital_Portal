package com.swasthlink.consent.seed;

import com.swasthlink.consent.domain.AuditLog;
import com.swasthlink.consent.domain.PermissionRequest;
import com.swasthlink.consent.domain.RecordShare;
import com.swasthlink.consent.repository.AuditLogRepository;
import com.swasthlink.consent.repository.PermissionRequestRepository;
import com.swasthlink.consent.repository.RecordShareRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Component
@ConditionalOnProperty(name = "swasthlink.demo.enabled", havingValue = "true", matchIfMissing = true)
public class DemoDataSeeder implements ApplicationRunner {

    private static final String DEMO_HOSPITAL_ID = "hsp_demo_001";
    private static final String DEMO_HOSPITAL_NAME = "City Care Hospital";
    private static final String DEMO_EMAIL = "demo@citycarehospital.com";
    private static final String DEMO_PATIENT_ID = "PAT001";

    private final PermissionRequestRepository permissionRequestRepository;
    private final RecordShareRepository recordShareRepository;
    private final AuditLogRepository auditLogRepository;

    public DemoDataSeeder(
            PermissionRequestRepository permissionRequestRepository,
            RecordShareRepository recordShareRepository,
            AuditLogRepository auditLogRepository) {
        this.permissionRequestRepository = permissionRequestRepository;
        this.recordShareRepository = recordShareRepository;
        this.auditLogRepository = auditLogRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (permissionRequestRepository.count() > 0) {
            return;
        }

        seedPermissions();
        seedShares();
        seedAuditLogs();
    }

    private void seedPermissions() {
        permissionRequest("REQ001", "Apollo Hospital", "Dr. Rajesh Khanna", "Rahul Sharma", "PAT003",
                "Full Records", "Lab Reports, Prescriptions", 2, "09:40 AM", "Pending");
        permissionRequest("REQ002", "Max Healthcare", "Dr. Priya Mehta", "Anjali Gupta", "PAT002",
                "Specific Records", "Imaging Reports", 3, "11:15 AM", "Pending");
        permissionRequest("REQ003", "Fortis Hospital", "Dr. Anil Kapoor", "Sneha Reddy", "PAT005",
                "Lab Reports", "Blood Test, Pathology", 4, "02:30 PM", "Pending");
        permissionRequest("REQ004", "Medanta Medicity", "Dr. Kavita Singh", "Vikram Singh", "PAT001",
                "Imaging Reports", "MRI Scan, CT Scan", 6, "10:05 AM", "Rejected");
        permissionRequest("REQ005", "Manipal Hospital", "Dr. Suresh Nair", "Meera Iyer", "PAT004",
                "Full Records", "Complete Medical History", 8, "04:20 PM", "Approved");
        permissionRequest("REQ006", "AIIMS Delhi", "Dr. Arun Joshi", "Karan Malhotra", "PAT006",
                "Prescriptions", "Recent Prescriptions", 1, "08:55 AM", "Pending");
    }

    private void permissionRequest(
            String id,
            String requester,
            String requesterDoctor,
            String patientName,
            String patientId,
            String accessType,
            String records,
            int daysAgo,
            String requestedAt,
            String status) {

        PermissionRequest request = new PermissionRequest();
        request.setId(id);
        request.setHospitalId(DEMO_HOSPITAL_ID);
        request.setRequesterHospitalId(null);
        request.setRequester(requester);
        request.setRequesterDoctor(requesterDoctor);
        request.setPatientId(patientId);
        request.setPatientName(patientName);
        request.setAccessType(accessType);
        request.setRecords(records);
        request.setRequestedOn(LocalDate.now().minusDays(daysAgo));
        request.setRequestedAt(requestedAt);
        request.setStatus(status);

        if (!"Pending".equalsIgnoreCase(status)) {
            request.setRespondedAt(Instant.now().minus(daysAgo - 1L, ChronoUnit.DAYS));
        }

        permissionRequestRepository.save(request);
    }

    private void seedShares() {
        share("SHR001", "Blood Test Report - January 2024", "Lab Report", "Rahul Sharma", "PAT003",
                "Apollo Hospital", "View Only", 5, 25, "Active", "9f2a1c3e5b7d4f6a8c0e2b4d6f8a0c2e");
        share("SHR002", "MRI Scan - Brain", "Imaging Report", "Anjali Gupta", "PAT002",
                "Max Healthcare", "Download", 10, 20, "Active", "1a3c5e7b9d0f2a4c6e8b0d2f4a6c8e0b");
        share("SHR003", "Discharge Summary", "Health Record", "Sneha Reddy", "PAT005",
                "Fortis Hospital", "View Only", 30, -2, "Expired", "2b4d6f8a0c2e4b6d8f0a2c4e6b8d0f2a");
        share("SHR004", "Prescription - Dr. Mehta", "Prescription", "Vikram Singh", "PAT001",
                "Medanta Medicity", "Full Access", 14, 16, "Active", "3c5e7a9b1d3f5a7c9e1b3d5f7a9c1e3b");
        share("SHR005", "X-Ray Chest", "Imaging Report", "Meera Iyer", "PAT004",
                "Manipal Hospital", "View Only", 40, -10, "Revoked", "4d6f8b0c2e4a6c8e0b2d4f6a8c0e2b4d");

        RecordShare revoked = recordShareRepository.findById("SHR005").orElseThrow();
        revoked.setRevokedAt(Instant.now().minus(20, ChronoUnit.DAYS));
        recordShareRepository.save(revoked);
    }

    private void share(
            String id,
            String recordName,
            String recordType,
            String patientName,
            String patientId,
            String sharedWith,
            String permission,
            int sharedDaysAgo,
            int expiresInDays,
            String status,
            String accessToken) {

        RecordShare share = new RecordShare();
        share.setId(id);
        share.setHospitalId(DEMO_HOSPITAL_ID);
        share.setRecordName(recordName);
        share.setRecordType(recordType);
        share.setPatientId(patientId);
        share.setPatientName(patientName);
        share.setSharedWith(sharedWith);
        share.setPermission(permission);
        share.setSharedOn(LocalDate.now().minusDays(sharedDaysAgo));
        share.setExpiresOn(LocalDate.now().plusDays(expiresInDays));
        share.setStatus(status);
        share.setAccessToken(accessToken);
        recordShareRepository.save(share);
    }

    private void seedAuditLogs() {
        audit(4, "Permission requested", "Record access requested for Sneha Reddy");
        audit(3, "Record shared", "MRI Scan - Brain shared with Max Healthcare");
        audit(6, "Permission rejected", "Access for Vikram Singh rejected");
        audit(8, "Permission approved", "Access for Meera Iyer approved");
        audit(12, "Share revoked", "Discharge Summary access revoked");
        audit(14, "Record shared", "Prescription - Dr. Mehta shared with Medanta Medicity");
        audit(20, "Login", "Hospital admin signed in");
        audit(25, "Permission requested", "Record access requested for Rahul Sharma");
    }

    private void audit(int daysAgo, String action, String detail) {
        AuditLog log = new AuditLog();
        log.setHospitalId(DEMO_HOSPITAL_ID);
        log.setActor(DEMO_HOSPITAL_NAME);
        log.setAction(action);
        log.setDetail(detail);
        auditLogRepository.save(log);
    }
}
