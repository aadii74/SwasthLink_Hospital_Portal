package com.swasthlink.clinical.service;

import com.swasthlink.common.core.exception.BadRequestException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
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
import java.util.Map;
import java.util.UUID;

@Component
public class ClinicalFileStorage {

    private static final Logger log = LoggerFactory.getLogger(ClinicalFileStorage.class);

    private static final long MAX_BYTES = 20L * 1024 * 1024;

    private static final Map<String, String> ALLOWED_TYPES = Map.of(
            "application/pdf", "pdf",
            "image/jpeg", "jpg",
            "image/png", "png",
            "application/dicom", "dcm"
    );

    private final Path root;

    public ClinicalFileStorage(@Value("${swasthlink.storage.root:./uploads}") String root) {
        this.root = Paths.get(root).toAbsolutePath().normalize();
    }

    public String store(MultipartFile file, String folder) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please upload a file");
        }

        if (file.getSize() > MAX_BYTES) {
            throw new BadRequestException("File must not exceed 20 MB");
        }

        String contentType = file.getContentType() == null
                ? ""
                : file.getContentType().toLowerCase(Locale.ROOT);

        String extension = ALLOWED_TYPES.get(contentType);

        if (extension == null) {
            throw new BadRequestException("Only PDF, JPG, PNG and DICOM files are supported");
        }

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
            throw new IllegalStateException("Unable to store uploaded file", exception);
        }
    }

    public Resource load(String relativePath) {
        try {
            Path file = root.resolve(relativePath).normalize();

            if (!file.startsWith(root) || !Files.exists(file)) {
                throw new BadRequestException("File not found");
            }

            return new UrlResource(file.toUri());
        } catch (MalformedURLException exception) {
            throw new IllegalArgumentException("Invalid file path", exception);
        }
    }

    public void deleteQuietly(String relativePath) {
        if (relativePath == null) {
            return;
        }

        try {
            Path file = root.resolve(relativePath).normalize();

            if (file.startsWith(root)) {
                Files.deleteIfExists(file);
            }
        } catch (IOException exception) {
            log.warn("Unable to delete file {}: {}", relativePath, exception.getMessage());
        }
    }
}
