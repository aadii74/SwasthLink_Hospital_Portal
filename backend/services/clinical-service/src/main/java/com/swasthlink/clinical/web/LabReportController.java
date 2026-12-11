package com.swasthlink.clinical.web;

import com.swasthlink.clinical.domain.LabReport;
import com.swasthlink.clinical.service.ClinicalFileStorage;
import com.swasthlink.clinical.service.LabReportService;
import com.swasthlink.clinical.web.dto.LabReportRequest;
import com.swasthlink.clinical.web.dto.LabReportResponse;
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
@RequestMapping("/api/lab-reports")
public class LabReportController {

    private final LabReportService labReportService;
    private final ClinicalFileStorage fileStorage;

    public LabReportController(
            LabReportService labReportService,
            ClinicalFileStorage fileStorage) {
        this.labReportService = labReportService;
        this.fileStorage = fileStorage;
    }

    @GetMapping
    public ResponseEntity<PageResponse<LabReportResponse>> list(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String patientId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(labReportService.list(
                hospitalId, search, status, category, patientId, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LabReportResponse> get(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        return ResponseEntity.ok(labReportService.get(hospitalId, id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<LabReportResponse> create(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @Valid @RequestBody LabReportRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(labReportService.create(hospitalId, request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LabReportResponse> update(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id,
            @Valid @RequestBody LabReportRequest request) {
        return ResponseEntity.ok(labReportService.update(hospitalId, id, request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        labReportService.delete(hospitalId, id);
    }

    @PostMapping("/{id}/file")
    public ResponseEntity<LabReportResponse> uploadFile(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(labReportService.uploadFile(hospitalId, id, file));
    }

    @GetMapping("/{id}/file")
    public ResponseEntity<Resource> downloadFile(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        LabReport report = labReportService.requireReport(hospitalId, id);

        if (report.getAttachmentPath() == null) {
            throw new NotFoundException("No file is attached to this report");
        }

        return DownloadResponses.attachment(
                fileStorage.load(report.getAttachmentPath()),
                report.getAttachmentName(),
                report.getAttachmentContentType());
    }
}
