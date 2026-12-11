package com.swasthlink.clinical.seed;

import com.swasthlink.clinical.domain.HealthRecord;
import com.swasthlink.clinical.domain.ImagingReport;
import com.swasthlink.clinical.domain.LabReport;
import com.swasthlink.clinical.domain.Prescription;
import com.swasthlink.clinical.domain.PrescriptionMedicine;
import com.swasthlink.clinical.repository.HealthRecordRepository;
import com.swasthlink.clinical.repository.ImagingReportRepository;
import com.swasthlink.clinical.repository.LabReportRepository;
import com.swasthlink.clinical.repository.PrescriptionRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Component
@ConditionalOnProperty(prefix = "swasthlink.demo", name = "enabled", havingValue = "true", matchIfMissing = true)
public class DemoDataSeeder implements ApplicationRunner {

    private static final String HOSPITAL_ID = "hsp_demo_001";

    private final HealthRecordRepository healthRecordRepository;
    private final PrescriptionRepository prescriptionRepository;
    private final LabReportRepository labReportRepository;
    private final ImagingReportRepository imagingReportRepository;

    public DemoDataSeeder(
            HealthRecordRepository healthRecordRepository,
            PrescriptionRepository prescriptionRepository,
            LabReportRepository labReportRepository,
            ImagingReportRepository imagingReportRepository) {
        this.healthRecordRepository = healthRecordRepository;
        this.prescriptionRepository = prescriptionRepository;
        this.labReportRepository = labReportRepository;
        this.imagingReportRepository = imagingReportRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        seedHealthRecords();
        seedPrescriptions();
        seedLabReports();
        seedImagingReports();
    }

    private void seedHealthRecords() {
        if (healthRecordRepository.count() > 0) {
            return;
        }

        healthRecordRepository.saveAll(List.of(
                record("REC001", "PAT001", "Rahul Kumar", "Diagnosis", "General Health Checkup",
                        "Dr. Amit Sharma", LocalDate.of(2026, 11, 20), "Verified",
                        "Routine annual health checkup with normal vitals and basic blood work."),
                record("REC002", "PAT002", "Priya Sharma", "Lab Report", "Blood Test Report",
                        "Dr. Neha Gupta", LocalDate.of(2026, 11, 15), "Available",
                        "Complete blood count results are within the normal reference range."),
                record("REC003", "PAT003", "Amit Singh", "Prescription", "Medication Prescription",
                        "Dr. Rahul Verma", LocalDate.of(2026, 10, 28), "Available",
                        "Prescription issued for acute viral fever with supportive medication."),
                record("REC004", "PAT001", "Rahul Kumar", "Imaging", "Chest X-Ray",
                        "Dr. Priya Singh", LocalDate.of(2026, 10, 12), "Pending",
                        "Chest X-ray requested. Radiology report is pending review."),
                record("REC005", "PAT002", "Priya Sharma", "Discharge Summary", "Hospital Discharge Summary",
                        "Dr. Amit Sharma", LocalDate.of(2026, 9, 25), "Archived",
                        "Patient discharge information and treatment summary maintained in the medical record.")
        ));
    }

    private void seedPrescriptions() {
        if (prescriptionRepository.count() > 0) {
            return;
        }

        Prescription first = prescription("PRE001", "PAT001", "Rahul Sharma", "31 years", "Male",
                "Dr. Amit Sharma", "General Medicine", "General", LocalDate.of(2026, 12, 1),
                LocalDate.of(2026, 12, 8), "Acute viral fever with mild dehydration.",
                "Take plenty of fluids and rest. Return immediately if the fever persists beyond three days.",
                "Active");
        first.addMedicine(medicine("Paracetamol 650 mg", "1 tablet", "Twice a day", "5 days", "After meals", 0));
        first.addMedicine(medicine("Cetirizine 10 mg", "1 tablet", "Once a day", "5 days", "At night", 1));
        first.addMedicine(medicine("ORS Sachet", "1 sachet", "Thrice a day", "3 days", "Dissolve in 1 litre of water", 2));

        Prescription second = prescription("PRE002", "PAT002", "Priya Verma", "27 years", "Female",
                "Dr. Neha Gupta", "Dermatology", "Follow-up", LocalDate.of(2026, 11, 28),
                LocalDate.of(2026, 12, 12), "Skin infection improving with current medication.",
                "Continue medication for the full course and keep the affected area clean and dry.",
                "Active");
        second.addMedicine(medicine("Amoxicillin 500 mg", "1 capsule", "Thrice a day", "7 days", "After meals", 0));
        second.addMedicine(medicine("Pantoprazole 40 mg", "1 tablet", "Once a day", "7 days", "Before breakfast", 1));

        Prescription third = prescription("PRE003", "PAT003", "Amit Kumar", "45 years", "Male",
                "Dr. Rahul Singh", "Emergency Medicine", "Emergency", LocalDate.of(2026, 11, 25),
                LocalDate.of(2026, 12, 2), "Acute gastroenteritis with electrolyte imbalance.",
                "Advised strict hydration and early review if symptoms return.",
                "Completed");
        third.addMedicine(medicine("Ondansetron 4 mg", "1 tablet", "Twice a day", "3 days", "Before meals", 0));
        third.addMedicine(medicine("Racecadotril 100 mg", "1 capsule", "Thrice a day", "3 days", "After meals", 1));

        Prescription fourth = prescription("PRE004", "PAT004", "Sneha Patel", "52 years", "Female",
                "Dr. Priya Sharma", "Cardiology", "Chronic", LocalDate.of(2026, 11, 20),
                LocalDate.of(2026, 12, 20), "Hypertension with type 2 diabetes mellitus.",
                "Monitor blood pressure and fasting sugar weekly. Low-salt and low-sugar diet advised.",
                "Active");
        fourth.addMedicine(medicine("Telmisartan 40 mg", "1 tablet", "Once a day", "30 days", "After breakfast", 0));
        fourth.addMedicine(medicine("Metformin 500 mg", "1 tablet", "Twice a day", "30 days", "After meals", 1));

        prescriptionRepository.saveAll(List.of(first, second, third, fourth));
    }

    private void seedLabReports() {
        if (labReportRepository.count() > 0) {
            return;
        }

        labReportRepository.saveAll(List.of(
                lab("LAB001", "PAT001", "Rahul Kumar", "Complete Blood Count (CBC)", "Hematology",
                        "Dr. Amit Sharma", LocalDate.of(2026, 12, 1), "Blood", "Routine", "Ready",
                        "Hemoglobin, WBC and platelet counts are within the normal reference range."),
                lab("LAB002", "PAT002", "Priya Sharma", "Urine Routine Examination", "Pathology",
                        "Dr. Neha Gupta", LocalDate.of(2026, 11, 29), "Urine", "Routine", "Pending",
                        "Sample received. Analysis is scheduled for the next batch."),
                lab("LAB003", "PAT003", "Amit Kumar", "Lipid Profile", "Biochemistry",
                        "Dr. Rahul Singh", LocalDate.of(2026, 11, 27), "Blood", "Routine", "Ready",
                        "Total cholesterol and triglycerides are marginally elevated. Clinical correlation advised."),
                lab("LAB004", "PAT004", "Sneha Patel", "Culture & Sensitivity", "Microbiology",
                        "Dr. Priya Sharma", LocalDate.of(2026, 11, 25), "Sputum", "Urgent", "Processing",
                        "Culture incubation in progress. Preliminary report expected soon."),
                lab("LAB005", "PAT005", "Vikas Yadav", "Thyroid Function Test (TSH)", "Biochemistry",
                        "Dr. Amit Sharma", LocalDate.of(2026, 11, 22), "Blood", "Urgent", "Critical",
                        "TSH level is significantly above the reference range. Immediate clinical review required."),
                lab("LAB006", "PAT006", "Anjali Singh", "HbA1c", "Biochemistry",
                        "Dr. Neha Gupta", LocalDate.of(2026, 11, 18), "Blood", "Routine", "Ready",
                        "HbA1c is 5.6 percent, indicating good long-term glycemic control.")
        ));
    }

    private void seedImagingReports() {
        if (imagingReportRepository.count() > 0) {
            return;
        }

        imagingReportRepository.saveAll(List.of(
                imaging("IMG001", "PAT001", "Rahul Kumar", "Chest X-Ray (PA View)", "X-Ray", "Chest",
                        "Dr. Priya Singh", LocalDate.of(2026, 12, 1), "Completed",
                        "Both lung fields are clear. No active pulmonary lesion or pleural effusion is seen."),
                imaging("IMG002", "PAT002", "Priya Sharma", "Brain MRI (Plain)", "MRI", "Brain",
                        "Dr. Rahul Singh", LocalDate.of(2026, 11, 30), "In Review",
                        "Images are under review by the radiologist. Provisional impression is awaited."),
                imaging("IMG003", "PAT003", "Amit Kumar", "Abdomen CT (Contrast)", "CT Scan", "Abdomen",
                        "Dr. Priya Sharma", LocalDate.of(2026, 11, 28), "Completed",
                        "No evidence of obstruction or free fluid. Visualised organs appear normal."),
                imaging("IMG004", "PAT004", "Sneha Patel", "Obstetric Ultrasound", "Ultrasound", "Pelvis",
                        "Dr. Neha Gupta", LocalDate.of(2026, 11, 26), "Pending",
                        "Scan scheduled. Report will be available after the radiologist review."),
                imaging("IMG005", "PAT005", "Vikas Yadav", "Lumbar Spine MRI", "MRI", "Spine",
                        "Dr. Rahul Singh", LocalDate.of(2026, 11, 24), "Critical",
                        "Disc bulge with nerve root compression at L4-L5. Urgent orthopedic review recommended."),
                imaging("IMG006", "PAT006", "Anjali Singh", "Wrist X-Ray (AP & Lateral)", "X-Ray", "Wrist",
                        "Dr. Priya Singh", LocalDate.of(2026, 11, 20), "Completed",
                        "Healed fracture line with good alignment. No new bony abnormality detected.")
        ));
    }

    private HealthRecord record(
            String id,
            String patientId,
            String patientName,
            String type,
            String title,
            String doctor,
            LocalDate date,
            String status,
            String description) {

        HealthRecord record = new HealthRecord();
        record.setId(id);
        record.setHospitalId(HOSPITAL_ID);
        record.setPatientId(patientId);
        record.setPatientName(patientName);
        record.setType(type);
        record.setTitle(title);
        record.setDoctor(doctor);
        record.setDate(date);
        record.setStatus(status);
        record.setDescription(description);

        return record;
    }

    private Prescription prescription(
            String id,
            String patientId,
            String patientName,
            String patientAge,
            String patientGender,
            String doctor,
            String department,
            String type,
            LocalDate date,
            LocalDate followUpDate,
            String diagnosis,
            String notes,
            String status) {

        Prescription prescription = new Prescription();
        prescription.setId(id);
        prescription.setHospitalId(HOSPITAL_ID);
        prescription.setPatientId(patientId);
        prescription.setPatientName(patientName);
        prescription.setPatientAge(patientAge);
        prescription.setPatientGender(patientGender);
        prescription.setDoctor(doctor);
        prescription.setDepartment(department);
        prescription.setType(type);
        prescription.setDate(date);
        prescription.setFollowUpDate(followUpDate);
        prescription.setDiagnosis(diagnosis);
        prescription.setNotes(notes);
        prescription.setStatus(status);

        return prescription;
    }

    private PrescriptionMedicine medicine(
            String name,
            String dosage,
            String frequency,
            String duration,
            String instructions,
            int position) {

        PrescriptionMedicine medicine = new PrescriptionMedicine();
        medicine.setName(name);
        medicine.setDosage(dosage);
        medicine.setFrequency(frequency);
        medicine.setDuration(duration);
        medicine.setInstructions(instructions);
        medicine.setPosition(position);

        return medicine;
    }

    private LabReport lab(
            String id,
            String patientId,
            String patientName,
            String testName,
            String category,
            String doctor,
            LocalDate date,
            String sampleType,
            String priority,
            String status,
            String result) {

        LabReport report = new LabReport();
        report.setId(id);
        report.setHospitalId(HOSPITAL_ID);
        report.setPatientId(patientId);
        report.setPatientName(patientName);
        report.setTestName(testName);
        report.setCategory(category);
        report.setDoctor(doctor);
        report.setDate(date);
        report.setSampleType(sampleType);
        report.setPriority(priority);
        report.setStatus(status);
        report.setResult(result);

        return report;
    }

    private ImagingReport imaging(
            String id,
            String patientId,
            String patientName,
            String scanName,
            String modality,
            String bodyPart,
            String doctor,
            LocalDate date,
            String status,
            String findings) {

        ImagingReport report = new ImagingReport();
        report.setId(id);
        report.setHospitalId(HOSPITAL_ID);
        report.setPatientId(patientId);
        report.setPatientName(patientName);
        report.setScanName(scanName);
        report.setModality(modality);
        report.setBodyPart(bodyPart);
        report.setDoctor(doctor);
        report.setDate(date);
        report.setStatus(status);
        report.setFindings(findings);

        return report;
    }
}
