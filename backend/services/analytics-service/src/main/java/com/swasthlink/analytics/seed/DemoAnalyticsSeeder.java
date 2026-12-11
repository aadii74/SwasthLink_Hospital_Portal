package com.swasthlink.analytics.seed;

import com.swasthlink.analytics.domain.AnalyticsEvent;
import com.swasthlink.analytics.domain.AnalyticsOverview;
import com.swasthlink.analytics.domain.DepartmentActivity;
import com.swasthlink.analytics.domain.MonthlyVisit;
import com.swasthlink.analytics.domain.RecordDistribution;
import com.swasthlink.analytics.domain.TopDiagnosis;
import com.swasthlink.analytics.repository.AnalyticsEventRepository;
import com.swasthlink.analytics.repository.AnalyticsOverviewRepository;
import com.swasthlink.analytics.repository.DepartmentActivityRepository;
import com.swasthlink.analytics.repository.MonthlyVisitRepository;
import com.swasthlink.analytics.repository.RecordDistributionRepository;
import com.swasthlink.analytics.repository.TopDiagnosisRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;

@Component
@ConditionalOnProperty(name = "swasthlink.demo.enabled", havingValue = "true", matchIfMissing = true)
public class DemoAnalyticsSeeder implements ApplicationRunner {

    private static final String DEMO_HOSPITAL_ID = "hsp_demo_001";
    private static final DateTimeFormatter MONTH_FORMAT =
            DateTimeFormatter.ofPattern("MMM", Locale.ENGLISH);

    private final AnalyticsOverviewRepository overviewRepository;
    private final MonthlyVisitRepository visitRepository;
    private final RecordDistributionRepository distributionRepository;
    private final DepartmentActivityRepository departmentRepository;
    private final TopDiagnosisRepository diagnosisRepository;
    private final AnalyticsEventRepository eventRepository;

    public DemoAnalyticsSeeder(
            AnalyticsOverviewRepository overviewRepository,
            MonthlyVisitRepository visitRepository,
            RecordDistributionRepository distributionRepository,
            DepartmentActivityRepository departmentRepository,
            TopDiagnosisRepository diagnosisRepository,
            AnalyticsEventRepository eventRepository) {
        this.overviewRepository = overviewRepository;
        this.visitRepository = visitRepository;
        this.distributionRepository = distributionRepository;
        this.departmentRepository = departmentRepository;
        this.diagnosisRepository = diagnosisRepository;
        this.eventRepository = eventRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (overviewRepository.count() > 0) {
            return;
        }

        seedOverview();
        seedVisits();
        seedDistribution();
        seedDepartments();
        seedDiagnoses();
        seedEvents();
    }

    private void seedOverview() {
        AnalyticsOverview overview = new AnalyticsOverview();
        overview.setHospitalId(DEMO_HOSPITAL_ID);
        overview.setTotalPatients(1248);
        overview.setActiveDoctors(48);
        overview.setPrescriptions(248);
        overview.setHealthRecords(3620);
        overview.setLabReports(380);
        overview.setImagingReports(210);
        overview.setUpdatedAt(Instant.now());
        overviewRepository.save(overview);
    }

    private void seedVisits() {
        List<Integer> values = List.of(420, 380, 465, 510, 478, 540);
        YearMonth start = YearMonth.now().minusMonths(values.size() - 1L);

        for (int index = 0; index < values.size(); index++) {
            MonthlyVisit visit = new MonthlyVisit();
            visit.setHospitalId(DEMO_HOSPITAL_ID);
            visit.setMonth(start.plusMonths(index).format(MONTH_FORMAT));
            visit.setVisits(values.get(index));
            visit.setPosition(index);
            visitRepository.save(visit);
        }
    }

    private void seedDistribution() {
        distribution("Prescriptions", 42, "bg-blue-500", 0);
        distribution("Lab Reports", 24, "bg-green-500", 1);
        distribution("Imaging Reports", 18, "bg-purple-500", 2);
        distribution("Other Records", 16, "bg-orange-500", 3);
    }

    private void distribution(String label, int count, String color, int position) {
        RecordDistribution slice = new RecordDistribution();
        slice.setHospitalId(DEMO_HOSPITAL_ID);
        slice.setLabel(label);
        slice.setCount(count);
        slice.setColor(color);
        slice.setPosition(position);
        distributionRepository.save(slice);
    }

    private void seedDepartments() {
        department("General Medicine", 12, 486, 112, 8.4, 0);
        department("Cardiology", 6, 214, 68, 5.1, 1);
        department("Orthopedics", 7, 198, 54, 3.6, 2);
        department("Pediatrics", 5, 176, 62, 6.2, 3);
        department("Dermatology", 4, 142, 38, -1.8, 4);
        department("Emergency", 9, 312, 96, 9.7, 5);
    }

    private void department(
            String name,
            int doctors,
            int patients,
            int prescriptions,
            double trend,
            int position) {

        DepartmentActivity activity = new DepartmentActivity();
        activity.setHospitalId(DEMO_HOSPITAL_ID);
        activity.setName(name);
        activity.setDoctors(doctors);
        activity.setPatients(patients);
        activity.setPrescriptions(prescriptions);
        activity.setTrend(trend);
        activity.setPosition(position);
        departmentRepository.save(activity);
    }

    private void seedDiagnoses() {
        diagnosis("Viral Fever", 86, 0);
        diagnosis("Hypertension", 74, 1);
        diagnosis("Type 2 Diabetes", 62, 2);
        diagnosis("Acute Gastritis", 48, 3);
        diagnosis("Seasonal Allergy", 36, 4);
    }

    private void diagnosis(String name, int count, int position) {
        TopDiagnosis diagnosis = new TopDiagnosis();
        diagnosis.setHospitalId(DEMO_HOSPITAL_ID);
        diagnosis.setName(name);
        diagnosis.setCount(count);
        diagnosis.setPosition(position);
        diagnosisRepository.save(diagnosis);
    }

    private void seedEvents() {
        event("seed-evt-001", "permission.requested", 1,
                "{\"requestId\":\"REQ001\",\"requester\":\"Apollo Hospital\",\"patientName\":\"Rahul Sharma\",\"accessType\":\"Full Records\"}");
        event("seed-evt-002", "permission.approved", 3,
                "{\"requestId\":\"REQ005\",\"requester\":\"Manipal Hospital\",\"patientName\":\"Meera Iyer\",\"accessType\":\"Full Records\"}");
        event("seed-evt-003", "prescription.created", 5,
                "{\"prescriptionId\":\"PRE001\",\"patientName\":\"Rahul Kumar\",\"doctor\":\"Dr. Amit Sharma\",\"status\":\"Active\"}");
        event("seed-evt-004", "lab-report.created", 8,
                "{\"reportId\":\"LAB001\",\"patientName\":\"Rahul Kumar\",\"testName\":\"Complete Blood Count\",\"status\":\"Completed\"}");
        event("seed-evt-005", "health-record.created", 12,
                "{\"recordId\":\"REC001\",\"patientName\":\"Rahul Kumar\",\"type\":\"Lab Report\",\"title\":\"CBC Report\",\"status\":\"Verified\"}");
        event("seed-evt-006", "record.shared", 20,
                "{\"shareId\":\"SHR001\",\"recordName\":\"Blood Test Report\",\"patientName\":\"Rahul Sharma\",\"sharedWith\":\"Apollo Hospital\",\"expiresOn\":\"2024-02-28\"}");
        event("seed-evt-007", "doctor.created", 30,
                "{\"doctorId\":\"DOC001\",\"name\":\"Dr. Amit Sharma\",\"department\":\"General Medicine\"}");
        event("seed-evt-008", "patient.created", 36,
                "{\"patientId\":\"PAT001\",\"name\":\"Rahul Kumar\",\"status\":\"Active\"}");
    }

    private void event(String eventId, String type, long hoursAgo, String payload) {
        AnalyticsEvent event = new AnalyticsEvent();
        event.setEventId(eventId);
        event.setType(type);
        event.setHospitalId(DEMO_HOSPITAL_ID);
        event.setOccurredAt(Instant.now().minusSeconds(hoursAgo * 3600));
        event.setConsumedAt(Instant.now().minusSeconds(hoursAgo * 3600 - 5));
        event.setPayload(payload);
        eventRepository.save(event);
    }
}
