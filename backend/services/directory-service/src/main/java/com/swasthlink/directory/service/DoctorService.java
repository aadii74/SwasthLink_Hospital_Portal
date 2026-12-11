package com.swasthlink.directory.service;

import com.swasthlink.common.core.Ids;
import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.directory.domain.Doctor;
import com.swasthlink.directory.repository.DoctorRepository;
import com.swasthlink.directory.web.dto.DoctorRequest;
import com.swasthlink.directory.web.dto.DoctorResponse;
import com.swasthlink.directory.web.dto.DoctorStats;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;
    private final EventPublisher eventPublisher;

    public DoctorService(DoctorRepository doctorRepository, EventPublisher eventPublisher) {
        this.doctorRepository = doctorRepository;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public PageResponse<DoctorResponse> list(
            String hospitalId,
            String search,
            String department,
            String status,
            int page,
            int size) {

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<Doctor> result = doctorRepository.search(
                hospitalId,
                blankToNull(search),
                blankToNull(department),
                blankToNull(status),
                PageRequest.of(safePage, safeSize, Sort.by("name").ascending()));

        return PageResponse.of(
                result.getContent().stream().map(DoctorResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional(readOnly = true)
    public DoctorResponse get(String hospitalId, String id) {
        return DoctorResponse.from(requireDoctor(hospitalId, id));
    }

    @Transactional
    public DoctorResponse create(String hospitalId, DoctorRequest request) {
        Doctor doctor = new Doctor();
        doctor.setId(Ids.prefixed("DOC"));
        doctor.setHospitalId(hospitalId);
        apply(doctor, request);

        doctorRepository.save(doctor);

        eventPublisher.publish(DomainEvent.of("doctor.created", hospitalId, Map.of(
                "doctorId", doctor.getId(),
                "name", doctor.getName(),
                "department", doctor.getDepartment() == null ? "" : doctor.getDepartment()
        )));

        return DoctorResponse.from(doctor);
    }

    @Transactional
    public DoctorResponse update(String hospitalId, String id, DoctorRequest request) {
        Doctor doctor = requireDoctor(hospitalId, id);
        apply(doctor, request);
        doctorRepository.save(doctor);

        return DoctorResponse.from(doctor);
    }

    @Transactional
    public void delete(String hospitalId, String id) {
        doctorRepository.delete(requireDoctor(hospitalId, id));
    }

    @Transactional(readOnly = true)
    public DoctorStats stats(String hospitalId) {
        return new DoctorStats(
                doctorRepository.countByHospitalId(hospitalId),
                doctorRepository.countByHospitalIdAndStatusIgnoreCase(hospitalId, "Active"),
                doctorRepository.countByHospitalIdAndStatusIgnoreCase(hospitalId, "Inactive"),
                doctorRepository.countDepartments(hospitalId)
        );
    }

    private void apply(Doctor doctor, DoctorRequest request) {
        String name = resolveName(request);

        if (name.isBlank()) {
            throw new BadRequestException("Doctor name is required");
        }

        if (!name.startsWith("Dr.") && !name.startsWith("Dr ")) {
            name = "Dr. " + name;
        }

        doctor.setName(name);

        if (request.getEmail() != null) {
            doctor.setEmail(request.getEmail().trim().toLowerCase());
        }

        if (request.getPhone() != null) {
            doctor.setPhone(request.getPhone().trim());
        }

        if (request.getSpecialization() != null) {
            doctor.setSpecialization(request.getSpecialization().trim());
        }

        if (request.getQualification() != null) {
            doctor.setQualification(request.getQualification().trim());
        }

        if (request.getDepartment() != null) {
            doctor.setDepartment(request.getDepartment().trim());
        }

        if (request.getExperience() != null) {
            doctor.setExperience(request.getExperience());
        }

        if (request.getGender() != null) {
            doctor.setGender(request.getGender().trim());
        }

        if (request.getDateOfBirth() != null) {
            doctor.setDateOfBirth(request.getDateOfBirth());
        }

        if (request.getAddress() != null) {
            doctor.setAddress(request.getAddress().trim());
        }

        if (request.getRegistrationNumber() != null) {
            doctor.setRegistrationNumber(request.getRegistrationNumber().trim());
        }

        doctor.setStatus(request.getStatus() == null || request.getStatus().isBlank()
                ? "Active"
                : request.getStatus().trim());
    }

    private String resolveName(DoctorRequest request) {
        if (request.getName() != null && !request.getName().isBlank()) {
            return request.getName().trim();
        }

        String first = request.getFirstName() == null ? "" : request.getFirstName().trim();
        String last = request.getLastName() == null ? "" : request.getLastName().trim();

        return (first + " " + last).trim();
    }

    private Doctor requireDoctor(String hospitalId, String id) {
        return doctorRepository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Doctor not found"));
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
