# ADR-0006: File storage behind a local directory for the reference build

- Status: Accepted
- Date: 2026-12-01

## Context

Clinical document upload and download are required, but introducing MinIO/S3 adds credentials, presigned URLs and another container to the first runnable version.

## Decision

Store uploaded files under a configurable `UPLOAD_ROOT` directory with opaque storage keys and serve them only through authenticated endpoints. Metadata lives in the owning service database. Access is always scoped by `hospitalId`.

## Consequences

### Positive

- No extra infrastructure for local development and CI.
- Download authorization is enforced by the same JWT filter as every other endpoint.
- The storage API is isolated in one class per service, keeping a future MinIO migration small.

### Negative

- Not horizontally scalable with local disks.
- No built-in encryption, versioning or lifecycle policy.

### Neutral

- Roadmap: replace the implementation with MinIO/S3 and presigned URLs; the HTTP contract should remain stable.
