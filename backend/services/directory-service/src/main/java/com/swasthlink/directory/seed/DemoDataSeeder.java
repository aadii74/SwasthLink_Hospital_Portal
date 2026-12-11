package com.swasthlink.directory.seed;

import com.swasthlink.directory.domain.Doctor;
import com.swasthlink.directory.domain.Patient;
import com.swasthlink.directory.repository.DoctorRepository;
import com.swasthlink.directory.repository.PatientRepository;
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

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public DemoDataSeeder(PatientRepository patientRepository, DoctorRepository doctorRepository) {
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        seedPatients();
        seedDoctors();
    }

    private void seedPatients() {
        if (patientRepository.count() > 0) {
            return;
        }

        LocalDate today = LocalDate.now();

        patientRepository.saveAll(List.of(
                patient("PAT001", "Rahul Kumar", "9876543210", "rahul@example.com", "Male", "O+",
                        LocalDate.of(1995, 4, 12), "Dehradun, Uttarakhand", today.minusDays(30),
                        "Active", "None", "None", "Sunita Kumar", "9876500011"),
                patient("PAT002", "Priya Sharma", "9876543211", "priya@example.com", "Female", "A+",
                        LocalDate.of(1998, 8, 20), "Haridwar, Uttarakhand", today.minusDays(20),
                        "Active", "Penicillin", "None", "Rakesh Sharma", "9876500012"),
                patient("PAT003", "Amit Singh", "9876543212", "amit@example.com", "Male", "B+",
                        LocalDate.of(1989, 2, 15), "Rishikesh, Uttarakhand", today.minusDays(10),
                        "Pending", "None", "Hypertension", "Kavita Singh", "9876500013"),
                patient("PAT004", "Neha Gupta", "9876543213", "neha@example.com", "Female", "AB+",
                        LocalDate.of(1993, 11, 10), "Dehradun, Uttarakhand", today.minusDays(5),
                        "Active", "Dust", "Migraine", "Rohit Gupta", "9876500014"),
                patient("PAT005", "Arjun Mehta", "9876543214", "arjun@example.com", "Male", "O-",
                        LocalDate.of(1988, 6, 25), "Mussoorie, Uttarakhand", today.minusDays(2),
                        "Inactive", "None", "Type 2 Diabetes", "Pooja Mehta", "9876500015"),
                patient("PAT006", "Anjali Singh", "9876543215", "anjali@example.com", "Female", "B-",
                        LocalDate.of(1996, 1, 5), "Dehradun, Uttarakhand", today.minusDays(1),
                        "Active", "Latex", "None", "Ramesh Singh", "9876500016")
        ));
    }

    private void seedDoctors() {
        if (doctorRepository.count() > 0) {
            return;
        }

        doctorRepository.saveAll(List.of(
                doctor("DOC001", "Dr. Rahul Sharma", "rahul.sharma@example.com", "9876543210",
                        "Cardiologist", "MBBS, MD", "Cardiology", 12, "Active", "Male",
                        LocalDate.of(1985, 4, 12), "Dehradun, Uttarakhand", "UP12345"),
                doctor("DOC002", "Dr. Priya Verma", "priya.verma@example.com", "9876543211",
                        "Neurologist", "MBBS, DM", "Neurology", 8, "Active", "Female",
                        LocalDate.of(1990, 8, 20), "Dehradun, Uttarakhand", "UP12346"),
                doctor("DOC003", "Dr. Amit Singh", "amit.singh@example.com", "9876543212",
                        "Orthopedic", "MBBS, MS", "Orthopedics", 15, "Inactive", "Male",
                        LocalDate.of(1980, 2, 15), "Haridwar, Uttarakhand", "UK12347"),
                doctor("DOC004", "Dr. Neha Gupta", "neha.gupta@example.com", "9876543213",
                        "Dermatologist", "MBBS, MD", "Dermatology", 6, "Active", "Female",
                        LocalDate.of(1993, 11, 10), "Dehradun, Uttarakhand", "UK12348"),
                doctor("DOC005", "Dr. Arjun Mehta", "arjun.mehta@example.com", "9876543214",
                        "Pediatrician", "MBBS, DCH", "Pediatrics", 10, "Active", "Male",
                        LocalDate.of(1988, 6, 25), "Rishikesh, Uttarakhand", "UK12349"),
                doctor("DOC006", "Dr. Meera Nair", "meera.nair@example.com", "9876543215",
                        "General Physician", "MBBS, MD", "General Medicine", 9, "Active", "Female",
                        LocalDate.of(1987, 3, 18), "Dehradun, Uttarakhand", "UK12350")
        ));
    }

    private Patient patient(
            String id,
            String name,
            String phone,
            String email,
            String gender,
            String bloodGroup,
            LocalDate dateOfBirth,
            String address,
            LocalDate registrationDate,
            String status,
            String allergies,
            String medicalConditions,
            String emergencyContactName,
            String emergencyContactPhone) {

        Patient patient = new Patient();
        patient.setId(id);
        patient.setHospitalId(HOSPITAL_ID);
        patient.setName(name);
        patient.setPhone(phone);
        patient.setEmail(email);
        patient.setGender(gender);
        patient.setBloodGroup(bloodGroup);
        patient.setDateOfBirth(dateOfBirth);
        patient.setAddress(address);
        patient.setRegistrationDate(registrationDate);
        patient.setStatus(status);
        patient.setAllergies(allergies);
        patient.setMedicalConditions(medicalConditions);
        patient.setEmergencyContactName(emergencyContactName);
        patient.setEmergencyContactPhone(emergencyContactPhone);

        return patient;
    }

    private Doctor doctor(
            String id,
            String name,
            String email,
            String phone,
            String specialization,
            String qualification,
            String department,
            int experience,
            String status,
            String gender,
            LocalDate dateOfBirth,
            String address,
            String registrationNumber) {

        Doctor doctor = new Doctor();
        doctor.setId(id);
        doctor.setHospitalId(HOSPITAL_ID);
        doctor.setName(name);
        doctor.setEmail(email);
        doctor.setPhone(phone);
        doctor.setSpecialization(specialization);
        doctor.setQualification(qualification);
        doctor.setDepartment(department);
        doctor.setExperience(experience);
        doctor.setStatus(status);
        doctor.setGender(gender);
        doctor.setDateOfBirth(dateOfBirth);
        doctor.setAddress(address);
        doctor.setRegistrationNumber(registrationNumber);

        return doctor;
    }
}
