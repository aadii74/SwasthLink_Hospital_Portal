# Roadmap

The repository is a complete, runnable reference implementation. The items below are deliberate production follow-ups, not missing functionality.

## Near term

- Replace local file storage with MinIO/S3 presigned uploads (ADR-0006).
- Add OpenAPI aggregation in the gateway and publish specs in CI.
- Add Testcontainers integration tests for PostgreSQL and RabbitMQ.
- Add Flyway migration checks (`flyway validate`) and schema diff review to CI.
- Add pagination and DTO contract tests for the Next.js client.

## Production hardening

- Move discovery to Kubernetes DNS or Eureka; replace static gateway URIs.
- Externalize JWT keys (asymmetric RS256) and rotate via secret manager.
- Replace in-memory OTP fallback with Redis only in production.
- Add email/SMS providers with retry and dead-letter queues.
- Add rate limiting at the gateway and account lockout in identity.
- Encrypt sensitive columns (Aadhaar hash pepper, KYC documents) with a KMS.
- Full audit pipeline: immutable append-only audit store and SIEM export.
- OpenTelemetry tracing, structured logging, Prometheus/Grafana dashboards.
- Backup and restore drills for every PostgreSQL database.

## Interoperability

- Align patient, encounter, prescription and report resources with FHIR R4.
- Add consent scopes and expiry enforcement at the record-access layer.
- Implement ABDM/ABHA identifiers where required by the target deployment.

## Product

- Appointment scheduling service.
- Billing and insurance claims service.
- Doctor and patient self-service portals.
- Multi-role access (doctor, nurse, lab technician) with fine-grained scopes.
