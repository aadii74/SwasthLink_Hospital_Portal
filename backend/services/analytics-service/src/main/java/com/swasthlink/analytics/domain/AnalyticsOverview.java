package com.swasthlink.analytics.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "analytics_overview")
public class AnalyticsOverview {

    @Id
    @Column(name = "hospital_id", length = 64)
    private String hospitalId;

    @Column(name = "total_patients", nullable = false)
    private long totalPatients;

    @Column(name = "active_doctors", nullable = false)
    private long activeDoctors;

    @Column(nullable = false)
    private long prescriptions;

    @Column(name = "health_records", nullable = false)
    private long healthRecords;

    @Column(name = "lab_reports", nullable = false)
    private long labReports;

    @Column(name = "imaging_reports", nullable = false)
    private long imagingReports;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public static AnalyticsOverview empty(String hospitalId) {
        AnalyticsOverview overview = new AnalyticsOverview();
        overview.setHospitalId(hospitalId);
        overview.setUpdatedAt(Instant.now());
        return overview;
    }

    public String getHospitalId() {
        return hospitalId;
    }

    public void setHospitalId(String hospitalId) {
        this.hospitalId = hospitalId;
    }

    public long getTotalPatients() {
        return totalPatients;
    }

    public void setTotalPatients(long totalPatients) {
        this.totalPatients = totalPatients;
    }

    public long getActiveDoctors() {
        return activeDoctors;
    }

    public void setActiveDoctors(long activeDoctors) {
        this.activeDoctors = activeDoctors;
    }

    public long getPrescriptions() {
        return prescriptions;
    }

    public void setPrescriptions(long prescriptions) {
        this.prescriptions = prescriptions;
    }

    public long getHealthRecords() {
        return healthRecords;
    }

    public void setHealthRecords(long healthRecords) {
        this.healthRecords = healthRecords;
    }

    public long getLabReports() {
        return labReports;
    }

    public void setLabReports(long labReports) {
        this.labReports = labReports;
    }

    public long getImagingReports() {
        return imagingReports;
    }

    public void setImagingReports(long imagingReports) {
        this.imagingReports = imagingReports;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}
