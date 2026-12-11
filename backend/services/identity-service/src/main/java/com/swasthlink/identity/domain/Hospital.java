package com.swasthlink.identity.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "hospitals")
public class Hospital {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "hospital_name", nullable = false)
    private String hospitalName;

    @Column(length = 500)
    private String address;

    @Column(name = "hfr_id", nullable = false, unique = true, length = 64)
    private String hfrId;

    @Column(name = "owner_name", nullable = false)
    private String ownerName;

    @Column(name = "owner_aadhaar_last4", nullable = false, length = 4)
    private String ownerAadhaarLast4;

    @Column(name = "owner_aadhaar_hash", nullable = false, length = 64)
    private String ownerAadhaarHash;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false, unique = true, length = 32)
    private String phone;

    @Column(name = "password_hash", nullable = false, length = 100)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 32)
    private HospitalStatus status;

    @Column(name = "kirayanama_path", length = 500)
    private String kirayanamaPath;

    @Column(length = 255)
    private String website;

    @Column(length = 2000)
    private String about;

    @Column(name = "logo_url", length = 500)
    private String logoUrl;

    @Column(name = "notify_permission_requests", nullable = false)
    private boolean notifyPermissionRequests = true;

    @Column(name = "notify_record_sharing", nullable = false)
    private boolean notifyRecordSharing = true;

    @Column(name = "notify_lab_results", nullable = false)
    private boolean notifyLabResults = true;

    @Column(name = "notify_weekly_summary", nullable = false)
    private boolean notifyWeeklySummary = false;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @Column(name = "verified_at")
    private Instant verifiedAt;

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;

        if (status == null) {
            status = HospitalStatus.PENDING_VERIFICATION;
        }
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getHospitalName() {
        return hospitalName;
    }

    public void setHospitalName(String hospitalName) {
        this.hospitalName = hospitalName;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getHfrId() {
        return hfrId;
    }

    public void setHfrId(String hfrId) {
        this.hfrId = hfrId;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    public String getOwnerAadhaarLast4() {
        return ownerAadhaarLast4;
    }

    public void setOwnerAadhaarLast4(String ownerAadhaarLast4) {
        this.ownerAadhaarLast4 = ownerAadhaarLast4;
    }

    public String getOwnerAadhaarHash() {
        return ownerAadhaarHash;
    }

    public void setOwnerAadhaarHash(String ownerAadhaarHash) {
        this.ownerAadhaarHash = ownerAadhaarHash;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public HospitalStatus getStatus() {
        return status;
    }

    public void setStatus(HospitalStatus status) {
        this.status = status;
    }

    public String getKirayanamaPath() {
        return kirayanamaPath;
    }

    public void setKirayanamaPath(String kirayanamaPath) {
        this.kirayanamaPath = kirayanamaPath;
    }

    public String getWebsite() {
        return website;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public String getAbout() {
        return about;
    }

    public void setAbout(String about) {
        this.about = about;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public boolean isNotifyPermissionRequests() {
        return notifyPermissionRequests;
    }

    public void setNotifyPermissionRequests(boolean notifyPermissionRequests) {
        this.notifyPermissionRequests = notifyPermissionRequests;
    }

    public boolean isNotifyRecordSharing() {
        return notifyRecordSharing;
    }

    public void setNotifyRecordSharing(boolean notifyRecordSharing) {
        this.notifyRecordSharing = notifyRecordSharing;
    }

    public boolean isNotifyLabResults() {
        return notifyLabResults;
    }

    public void setNotifyLabResults(boolean notifyLabResults) {
        this.notifyLabResults = notifyLabResults;
    }

    public boolean isNotifyWeeklySummary() {
        return notifyWeeklySummary;
    }

    public void setNotifyWeeklySummary(boolean notifyWeeklySummary) {
        this.notifyWeeklySummary = notifyWeeklySummary;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public Instant getVerifiedAt() {
        return verifiedAt;
    }

    public void setVerifiedAt(Instant verifiedAt) {
        this.verifiedAt = verifiedAt;
    }
}
