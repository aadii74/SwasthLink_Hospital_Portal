package com.swasthlink.directory.web;

import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.common.web.security.AuthAttributes;
import com.swasthlink.directory.service.PatientService;
import com.swasthlink.directory.web.dto.PatientRequest;
import com.swasthlink.directory.web.dto.PatientResponse;
import com.swasthlink.directory.web.dto.PatientStats;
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
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @GetMapping
    public ResponseEntity<PageResponse<PatientResponse>> list(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(patientService.list(hospitalId, search, status, page, size));
    }

    @GetMapping("/stats")
    public ResponseEntity<PatientStats> stats(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId) {
        return ResponseEntity.ok(patientService.stats(hospitalId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PatientResponse> get(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        return ResponseEntity.ok(patientService.get(hospitalId, id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<PatientResponse> create(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @Valid @RequestBody PatientRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(patientService.create(hospitalId, request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PatientResponse> update(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id,
            @Valid @RequestBody PatientRequest request) {
        return ResponseEntity.ok(patientService.update(hospitalId, id, request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        patientService.delete(hospitalId, id);
    }
}
