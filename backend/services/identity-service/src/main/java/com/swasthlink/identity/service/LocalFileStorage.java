package com.swasthlink.identity.service;

import com.swasthlink.common.core.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Component
public class LocalFileStorage {

    private static final long MAX_BYTES = 5L * 1024 * 1024;
    private static final Set<String> ALLOWED_TYPES = Set.of(
            "application/pdf",
            "image/jpeg",
            "image/png"
    );

    private final Path root;

    public LocalFileStorage(@Value("${swasthlink.storage.root:./uploads}") String root) {
        this.root = Paths.get(root).toAbsolutePath().normalize();
    }

    public String store(MultipartFile file, String folder) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please upload the required document");
        }

        if (file.getSize() > MAX_BYTES) {
            throw new BadRequestException("Document must not exceed 5 MB");
        }

        String contentType = file.getContentType() == null ? "" : file.getContentType().toLowerCase(Locale.ROOT);

        if (!ALLOWED_TYPES.contains(contentType)) {
            throw new BadRequestException("Only PDF, JPG and PNG documents are supported");
        }

        String extension = switch (contentType) {
            case "application/pdf" -> "pdf";
            case "image/png" -> "png";
            default -> "jpg";
        };

        String relativePath = folder + "/" + UUID.randomUUID() + "." + extension;
        Path target = root.resolve(relativePath).normalize();

        if (!target.startsWith(root)) {
            throw new BadRequestException("Invalid upload path");
        }

        try {
            Files.createDirectories(target.getParent());
            file.transferTo(target);
            return relativePath;
        } catch (IOException exception) {
            throw new IllegalStateException("Unable to store uploaded document", exception);
        }
    }

    public Resource load(String relativePath) {
        try {
            Path file = root.resolve(relativePath).normalize();

            if (!file.startsWith(root) || !Files.exists(file)) {
                throw new BadRequestException("Document not found");
            }

            return new UrlResource(file.toUri());
        } catch (MalformedURLException exception) {
            throw new IllegalArgumentException("Invalid document path", exception);
        }
    }
}
