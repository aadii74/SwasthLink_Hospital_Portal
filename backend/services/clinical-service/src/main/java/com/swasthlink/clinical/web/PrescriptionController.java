package com.swasthlink.clinical.web;

import com.swasthlink.clinical.service.PrescriptionService;
import com.swasthlink.clinical.web.dto.PrescriptionRequest;
import com.swasthlink.clinical.web.dto.PrescriptionResponse;
import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.common.web.security.AuthAttributes;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/prescriptions")
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    public PrescriptionController(PrescriptionService prescriptionService) {
        this.prescriptionService = prescriptionService;
    }

    @GetMapping
    public ResponseEntity<PageResponse<PrescriptionResponse>> list(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String patientId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(prescriptionService.list(
                hospitalId, search, status, type, patientId, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PrescriptionResponse> get(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        return ResponseEntity.ok(prescriptionService.get(hospitalId, id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<PrescriptionResponse> create(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @Valid @RequestBody PrescriptionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(prescriptionService.create(hospitalId, request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PrescriptionResponse> update(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id,
            @Valid @RequestBody PrescriptionRequest request) {
        return ResponseEntity.ok(prescriptionService.update(hospitalId, id, request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        prescriptionService.delete(hospitalId, id);
    }
}
