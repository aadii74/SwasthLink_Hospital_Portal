package com.swasthlink.consent.web;

import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.common.web.security.AuthAttributes;
import com.swasthlink.consent.service.PermissionService;
import com.swasthlink.consent.web.dto.PermissionRequestCreate;
import com.swasthlink.consent.web.dto.PermissionRequestResponse;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/permission-requests")
public class PermissionController {

    private final PermissionService permissionService;

    public PermissionController(PermissionService permissionService) {
        this.permissionService = permissionService;
    }

    @GetMapping
    public PageResponse<PermissionRequestResponse> list(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String accessType,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "100") int size) {

        return permissionService.list(hospitalId, search, status, accessType, page, size);
    }

    @GetMapping("/{id}")
    public PermissionRequestResponse get(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {

        return permissionService.get(hospitalId, id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PermissionRequestResponse create(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestAttribute(AuthAttributes.HOSPITAL_NAME) String hospitalName,
            @RequestAttribute(AuthAttributes.EMAIL) String email,
            @RequestBody PermissionRequestCreate request) {

        return permissionService.create(hospitalId, hospitalName, email, request);
    }

    @PostMapping("/{id}/approve")
    public PermissionRequestResponse approve(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestAttribute(AuthAttributes.HOSPITAL_NAME) String hospitalName,
            @RequestAttribute(AuthAttributes.EMAIL) String email,
            @PathVariable String id) {

        return permissionService.approve(hospitalId, id, hospitalName, email);
    }

    @PostMapping("/{id}/reject")
    public PermissionRequestResponse reject(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestAttribute(AuthAttributes.HOSPITAL_NAME) String hospitalName,
            @RequestAttribute(AuthAttributes.EMAIL) String email,
            @PathVariable String id) {

        return permissionService.reject(hospitalId, id, hospitalName, email);
    }
}
