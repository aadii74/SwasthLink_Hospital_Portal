package com.swasthlink.identity.seed;

import com.swasthlink.identity.domain.Hospital;
import com.swasthlink.identity.domain.HospitalStatus;
import com.swasthlink.identity.repository.HospitalRepository;
import com.swasthlink.identity.service.AadhaarHasher;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Component
@ConditionalOnProperty(prefix = "swasthlink.demo", name = "enabled", havingValue = "true", matchIfMissing = true)
public class DemoDataSeeder implements ApplicationRunner {

    private static final String DEMO_EMAIL = "demo@citycarehospital.com";
    private static final String DEMO_PHONE = "+919876543210";
    private static final String DEMO_PASSWORD = "Demo@123";
    private static final String DEMO_AADHAAR = "123456789012";

    private final HospitalRepository hospitalRepository;
    private final PasswordEncoder passwordEncoder;
    private final AadhaarHasher aadhaarHasher;

    public DemoDataSeeder(
            HospitalRepository hospitalRepository,
            PasswordEncoder passwordEncoder,
            AadhaarHasher aadhaarHasher) {
        this.hospitalRepository = hospitalRepository;
        this.passwordEncoder = passwordEncoder;
        this.aadhaarHasher = aadhaarHasher;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (hospitalRepository.existsById("hsp_demo_001")) {
            return;
        }

        Hospital hospital = new Hospital();
        hospital.setId("hsp_demo_001");
        hospital.setHospitalName("City Care Hospital");
        hospital.setAddress("24, Rajpur Road, Dehradun, Uttarakhand 248001");
        hospital.setHfrId("HFR123456");
        hospital.setOwnerName("Dr. Rajesh Verma");
        hospital.setOwnerAadhaarLast4(DEMO_AADHAAR.substring(8));
        hospital.setOwnerAadhaarHash(aadhaarHasher.hash(DEMO_AADHAAR));
        hospital.setEmail(DEMO_EMAIL);
        hospital.setPhone(DEMO_PHONE);
        hospital.setPasswordHash(passwordEncoder.encode(DEMO_PASSWORD));
        hospital.setStatus(HospitalStatus.ACTIVE);
        hospital.setVerifiedAt(Instant.now());
        hospital.setWebsite("www.citycarehospital.com");
        hospital.setAbout("A multi-speciality hospital providing trusted healthcare services with modern diagnostics and experienced medical professionals.");
        hospital.setNotifyPermissionRequests(true);
        hospital.setNotifyRecordSharing(true);
        hospital.setNotifyLabResults(true);
        hospital.setNotifyWeeklySummary(false);

        hospitalRepository.saveAll(List.of(hospital));
    }
}
