package com.swasthlink.clinical.web;

import com.swasthlink.clinical.domain.HealthRecord;
import com.swasthlink.clinical.service.ClinicalFileStorage;
import com.swasthlink.clinical.service.HealthRecordService;
import com.swasthlink.clinical.web.dto.HealthRecordRequest;
import com.swasthlink.clinical.web.dto.HealthRecordResponse;
import com.swasthlink.common.core.exception.NotFoundException;
import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.common.web.security.AuthAttributes;
import jakarta.validation.Valid;
import org.springframework.core.io.Resource;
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
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/health-records")
public class HealthRecordController {

    private final HealthRecordService healthRecordService;
    private final ClinicalFileStorage fileStorage;

    public HealthRecordController(
            HealthRecordService healthRecordService,
            ClinicalFileStorage fileStorage) {
        this.healthRecordService = healthRecordService;
        this.fileStorage = fileStorage;
    }

    @GetMapping
    public ResponseEntity<PageResponse<HealthRecordResponse>> list(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String patientId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(healthRecordService.list(
                hospitalId, search, type, status, patientId, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<HealthRecordResponse> get(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        return ResponseEntity.ok(healthRecordService.get(hospitalId, id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<HealthRecordResponse> create(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @Valid @RequestBody HealthRecordRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(healthRecordService.create(hospitalId, request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<HealthRecordResponse> update(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id,
            @Valid @RequestBody HealthRecordRequest request) {
        return ResponseEntity.ok(healthRecordService.update(hospitalId, id, request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        healthRecordService.delete(hospitalId, id);
    }

    @PostMapping("/{id}/document")
    public ResponseEntity<HealthRecordResponse> uploadDocument(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(healthRecordService.uploadDocument(hospitalId, id, file));
    }

    @GetMapping("/{id}/document")
    public ResponseEntity<Resource> downloadDocument(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        HealthRecord record = healthRecordService.requireRecord(hospitalId, id);

        if (record.getDocumentPath() == null) {
            throw new NotFoundException("No document is attached to this record");
        }

        return DownloadResponses.attachment(
                fileStorage.load(record.getDocumentPath()),
                record.getDocumentName(),
                record.getDocumentContentType());
    }
}
