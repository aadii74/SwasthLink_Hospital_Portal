package com.swasthlink.consent.web;

import com.swasthlink.common.core.web.PageResponse;
import com.swasthlink.common.web.security.AuthAttributes;
import com.swasthlink.consent.service.ShareService;
import com.swasthlink.consent.web.dto.ShareCreate;
import com.swasthlink.consent.web.dto.ShareResponse;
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
@RequestMapping("/api/shares")
public class ShareController {

    private final ShareService shareService;

    public ShareController(ShareService shareService) {
        this.shareService = shareService;
    }

    @GetMapping
    public PageResponse<ShareResponse> list(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "100") int size) {

        return shareService.list(hospitalId, search, status, page, size);
    }

    @GetMapping("/{id}")
    public ShareResponse get(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @PathVariable String id) {

        return shareService.get(hospitalId, id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ShareResponse create(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestAttribute(AuthAttributes.HOSPITAL_NAME) String hospitalName,
            @RequestAttribute(AuthAttributes.EMAIL) String email,
            @RequestBody ShareCreate request) {

        return shareService.create(hospitalId, hospitalName, email, request);
    }

    @PostMapping("/{id}/revoke")
    public ShareResponse revoke(
            @RequestAttribute(AuthAttributes.HOSPITAL_ID) String hospitalId,
            @RequestAttribute(AuthAttributes.HOSPITAL_NAME) String hospitalName,
            @RequestAttribute(AuthAttributes.EMAIL) String email,
            @PathVariable String id) {

        return shareService.revoke(hospitalId, id, hospitalName, email);
    }
}
