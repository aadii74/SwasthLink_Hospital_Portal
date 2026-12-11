package com.swasthlink.directory.service;

import com.swasthlink.common.core.Ids;
import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.directory.domain.Patient;
import com.swasthlink.directory.repository.PatientRepository;
import com.swasthlink.directory.web.dto.PatientRequest;
import com.swasthlink.directory.web.dto.PatientResponse;
import com.swasthlink.directory.web.dto.PatientStats;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Map;

@Service
public class PatientService {

    private final PatientRepository patientRepository;
    private final EventPublisher eventPublisher;

    public PatientService(PatientRepository patientRepository, EventPublisher eventPublisher) {
        this.patientRepository = patientRepository;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public PageResponse<PatientResponse> list(
            String hospitalId,
            String search,
            String status,
            int page,
            int size) {

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<Patient> result = patientRepository.search(
                hospitalId,
                blankToNull(search),
                blankToNull(status),
                PageRequest.of(safePage, safeSize, Sort.by("name").ascending()));

        return PageResponse.of(
                result.getContent().stream().map(PatientResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional(readOnly = true)
    public PatientResponse get(String hospitalId, String id) {
        return PatientResponse.from(requirePatient(hospitalId, id));
    }

    @Transactional
    public PatientResponse create(String hospitalId, PatientRequest request) {
        Patient patient = new Patient();
        patient.setId(Ids.prefixed("PAT"));
        patient.setHospitalId(hospitalId);
        apply(patient, request, true);

        patientRepository.save(patient);

        eventPublisher.publish(DomainEvent.of("patient.created", hospitalId, Map.of(
                "patientId", patient.getId(),
                "name", patient.getName(),
                "status", patient.getStatus()
        )));

        return PatientResponse.from(patient);
    }

    @Transactional
    public PatientResponse update(String hospitalId, String id, PatientRequest request) {
        Patient patient = requirePatient(hospitalId, id);
        apply(patient, request, false);
        patientRepository.save(patient);

        return PatientResponse.from(patient);
    }

    @Transactional
    public void delete(String hospitalId, String id) {
        patientRepository.delete(requirePatient(hospitalId, id));
    }

    @Transactional(readOnly = true)
    public PatientStats stats(String hospitalId) {
        LocalDate monthStart = LocalDate.now().withDayOfMonth(1);

        return new PatientStats(
                patientRepository.countByHospitalId(hospitalId),
                patientRepository.countByHospitalIdAndStatusIgnoreCase(hospitalId, "Active"),
                patientRepository.countByHospitalIdAndStatusIgnoreCase(hospitalId, "Pending"),
                patientRepository.countByHospitalIdAndRegistrationDateGreaterThanEqual(hospitalId, monthStart)
        );
    }

    private void apply(Patient patient, PatientRequest request, boolean creating) {
        String name = resolveName(request);

        if (name.isBlank()) {
            throw new BadRequestException("Patient name is required");
        }

        patient.setName(name);

        if (request.getPhone() != null) {
            patient.setPhone(request.getPhone().trim());
        }

        if (request.getEmail() != null) {
            patient.setEmail(request.getEmail().trim().toLowerCase());
        }

        if (request.getGender() != null) {
            patient.setGender(request.getGender().trim());
        }

        if (request.getBloodGroup() != null) {
            patient.setBloodGroup(request.getBloodGroup().trim());
        }

        if (request.getDateOfBirth() != null) {
            patient.setDateOfBirth(request.getDateOfBirth());
        }

        if (request.getAddress() != null) {
            patient.setAddress(request.getAddress().trim());
        }

        if (request.getAllergies() != null) {
            patient.setAllergies(request.getAllergies().trim());
        }

        if (request.getMedicalConditions() != null) {
            patient.setMedicalConditions(request.getMedicalConditions().trim());
        }

        if (request.getEmergencyContactName() != null) {
            patient.setEmergencyContactName(request.getEmergencyContactName().trim());
        }

        if (request.getEmergencyContactPhone() != null) {
            patient.setEmergencyContactPhone(request.getEmergencyContactPhone().trim());
        }

        patient.setStatus(request.getStatus() == null || request.getStatus().isBlank()
                ? "Active"
                : request.getStatus().trim());

        if (creating) {
            patient.setRegistrationDate(request.getRegistrationDate() == null
                    ? LocalDate.now()
                    : request.getRegistrationDate());
        } else if (request.getRegistrationDate() != null) {
            patient.setRegistrationDate(request.getRegistrationDate());
        }
    }

    private String resolveName(PatientRequest request) {
        if (request.getName() != null && !request.getName().isBlank()) {
            return request.getName().trim();
        }

        String first = request.getFirstName() == null ? "" : request.getFirstName().trim();
        String last = request.getLastName() == null ? "" : request.getLastName().trim();

        return (first + " " + last).trim();
    }

    private Patient requirePatient(String hospitalId, String id) {
        return patientRepository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Patient not found"));
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
