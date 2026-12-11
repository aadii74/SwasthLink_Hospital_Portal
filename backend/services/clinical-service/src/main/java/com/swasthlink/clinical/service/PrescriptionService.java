package com.swasthlink.clinical.service;

import com.swasthlink.clinical.domain.Prescription;
import com.swasthlink.clinical.domain.PrescriptionMedicine;
import com.swasthlink.clinical.repository.PrescriptionRepository;
import com.swasthlink.clinical.web.dto.MedicineRequest;
import com.swasthlink.clinical.web.dto.PrescriptionRequest;
import com.swasthlink.clinical.web.dto.PrescriptionResponse;
import com.swasthlink.common.core.Ids;
import com.swasthlink.common.core.events.DomainEvent;
import com.swasthlink.common.core.events.EventPublisher;
import com.swasthlink.common.core.exception.BadRequestException;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.common.core.web.PageResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Service
public class PrescriptionService {

    private final PrescriptionRepository repository;
    private final EventPublisher eventPublisher;

    public PrescriptionService(PrescriptionRepository repository, EventPublisher eventPublisher) {
        this.repository = repository;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public PageResponse<PrescriptionResponse> list(
            String hospitalId,
            String search,
            String status,
            String type,
            String patientId,
            int page,
            int size) {

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Page<Prescription> result = repository.search(
                hospitalId,
                blankToNull(search),
                blankToNull(type),
                blankToNull(status),
                blankToNull(patientId),
                PageRequest.of(safePage, safeSize,
                        Sort.by("date").descending().and(Sort.by("id").descending())));

        return PageResponse.of(
                result.getContent().stream().map(PrescriptionResponse::from).toList(),
                safePage,
                safeSize,
                result.getTotalElements());
    }

    @Transactional(readOnly = true)
    public PrescriptionResponse get(String hospitalId, String id) {
        return PrescriptionResponse.from(requireDetailed(hospitalId, id));
    }

    @Transactional
    public PrescriptionResponse create(String hospitalId, PrescriptionRequest request) {
        Prescription prescription = new Prescription();
        prescription.setId(Ids.prefixed("PRE"));
        prescription.setHospitalId(hospitalId);
        apply(prescription, request, true);

        repository.save(prescription);

        eventPublisher.publish(DomainEvent.of("prescription.created", hospitalId, Map.of(
                "prescriptionId", prescription.getId(),
                "patientName", prescription.getPatientName(),
                "doctor", prescription.getDoctor() == null ? "" : prescription.getDoctor(),
                "status", prescription.getStatus()
        )));

        return PrescriptionResponse.from(prescription);
    }

    @Transactional
    public PrescriptionResponse update(String hospitalId, String id, PrescriptionRequest request) {
        Prescription prescription = repository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Prescription not found"));

        apply(prescription, request, false);
        repository.save(prescription);

        return PrescriptionResponse.from(prescription);
    }

    @Transactional
    public void delete(String hospitalId, String id) {
        Prescription prescription = repository.findByIdAndHospitalId(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Prescription not found"));

        repository.delete(prescription);
    }

    private Prescription requireDetailed(String hospitalId, String id) {
        return repository.findDetailed(id, hospitalId)
                .orElseThrow(() -> new NotFoundException("Prescription not found"));
    }

    private void apply(Prescription prescription, PrescriptionRequest request, boolean creating) {
        if (request.getPatientName() == null || request.getPatientName().isBlank()) {
            throw new BadRequestException("Patient name is required");
        }

        prescription.setPatientName(request.getPatientName().trim());
        prescription.setPatientId(trimToNull(request.getPatientId()));
        prescription.setPatientAge(trimToNull(request.getPatientAge()));
        prescription.setPatientGender(trimToNull(request.getPatientGender()));
        prescription.setDoctor(trimToNull(request.getDoctor()));
        prescription.setDepartment(trimToNull(request.getDepartment()));
        prescription.setDiagnosis(trimToNull(request.getDiagnosis()));
        prescription.setNotes(trimToNull(request.getNotes()));

        prescription.setType(request.getType() == null || request.getType().isBlank()
                ? "General"
                : request.getType().trim());

        prescription.setStatus(request.getStatus() == null || request.getStatus().isBlank()
                ? "Active"
                : request.getStatus().trim());

        if (request.getDate() != null) {
            prescription.setDate(request.getDate());
        } else if (creating) {
            prescription.setDate(LocalDate.now());
        }

        if (request.getFollowUpDate() != null) {
            prescription.setFollowUpDate(request.getFollowUpDate());
        }

        replaceMedicines(prescription, request.getMedicines());
    }

    private void replaceMedicines(Prescription prescription, List<MedicineRequest> medicines) {
        prescription.getMedicines().clear();

        if (medicines == null) {
            return;
        }

        int position = 0;

        for (MedicineRequest request : medicines) {
            if (request.name() == null || request.name().isBlank()) {
                throw new BadRequestException("Medicine name is required");
            }

            PrescriptionMedicine medicine = new PrescriptionMedicine();
            medicine.setName(request.name().trim());
            medicine.setDosage(trimToNull(request.dosage()));
            medicine.setFrequency(trimToNull(request.frequency()));
            medicine.setDuration(trimToNull(request.duration()));
            medicine.setInstructions(trimToNull(request.instructions()));
            medicine.setPosition(position++);

            prescription.addMedicine(medicine);
        }
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
