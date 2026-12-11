package com.swasthlink.clinical.web;

import com.swasthlink.clinical.domain.ImagingReport;
import com.swasthlink.clinical.service.ClinicalFileStorage;
import com.swasthlink.clinical.service.ImagingReportService;
import com.swasthlink.clinical.web.dto.ImagingReportRequest;
import com.swasthlink.clinical.web.dto.ImagingReportResponse;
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
@RequestMapping("/api/imaging-reports")
public class ImagingReportController {

    private final ImagingReportService imagingReportService;
    private final ClinicalFileStorage fileStorage;

    public ImagingReportController(
            ImagingReportService imagingReportService,
            ClinicalFileStorage fileStorage) {
        this.imagingReportService = imagingReportService;
        this.fileStorage = fileStorage;
    }

    @GetMapping
    public ResponseEntity<PageResponse<ImagingReportResponse>> list(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String modality,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(imagingReportService.list(
                hospitalId, search, status, modality, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ImagingReportResponse> get(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        return ResponseEntity.ok(imagingReportService.get(hospitalId, id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<ImagingReportResponse> create(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @Valid @RequestBody ImagingReportRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(imagingReportService.create(hospitalId, request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ImagingReportResponse> update(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id,
            @Valid @RequestBody ImagingReportRequest request) {
        return ResponseEntity.ok(imagingReportService.update(hospitalId, id, request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        imagingReportService.delete(hospitalId, id);
    }

    @PostMapping("/{id}/file")
    public ResponseEntity<ImagingReportResponse> uploadFile(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(imagingReportService.uploadFile(hospitalId, id, file));
    }

    @GetMapping("/{id}/file")
    public ResponseEntity<Resource> downloadFile(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {
        ImagingReport report = imagingReportService.requireReport(hospitalId, id);

        if (report.getAttachmentPath() == null) {
            throw new NotFoundException("No file is attached to this report");
        }

        return DownloadResponses.attachment(
                fileStorage.load(report.getAttachmentPath()),
                report.getAttachmentName(),
                report.getAttachmentContentType());
    }
}
