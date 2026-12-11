# Implementation Plan

This plan is fulfilled by the repository. Checked items are implemented and verified by `mvn -B clean verify`.

## Guiding principles

- Six bounded services plus an edge gateway; no service per screen.
- Database per service, no shared entities or tables.
- Synchronous reads only inside a service; cross-service effects are events.
- Every table row is scoped by `hospitalId` taken from the validated JWT.
- Documentation is part of the definition of done.

## Phase 0 - Foundation

- [x] Maven multi-module monorepo (`platform/*`, `services/*`, `infra`, `docs`)
- [x] Java 21 target, Spring Boot 3.5.x, Spring Cloud Gateway
- [x] `common-core` (JWT, event contract, pagination, ids)
- [x] `common-web` (JWT filter, error handling, request attributes)
- [x] `common-events` (RabbitMQ publisher with feature flag and safe no-op mode)
- [x] Docker Compose: PostgreSQL (one database per service), Redis, RabbitMQ
- [x] Docker image definition for every service
- [x] `.env.example`, `.gitignore`, CI workflow
- [x] Documentation skeleton, ADR log, C4 diagrams, API conventions

## Phase 1 - Identity

- [x] Hospital registration (multipart, KYC file, password policy, duplicate checks)
- [x] OTP generation, verification, resend with cooldown
- [x] Login with email or phone, pending-verification response
- [x] JWT issuing, `HttpOnly` cookie, logout
- [x] Forgot password, reset password with OTP
- [x] Hospital profile read/update and notification preferences
- [x] Demo hospital seed (`demo@citycarehospital.com` / `Demo@123`)
- [x] Aadhaar stored as last four digits plus salted hash only

## Phase 2 - Directory

- [x] Patient CRUD, search, status filter, pagination, stats
- [x] Doctor CRUD, search, department/status filters, pagination, stats
- [x] Demo patients and doctors seeded for the demo hospital
- [x] `patient.created`, `doctor.created` domain events

## Phase 3 - Clinical

- [x] Health records CRUD with document upload/download
- [x] Prescriptions CRUD with nested medicines
- [x] Lab reports CRUD with file upload/download
- [x] Imaging reports CRUD with file upload/download
- [x] Search, filters and pagination on every resource
- [x] Demo clinical data seeded for the demo hospital
- [x] `health-record.created`, `prescription.created`, `lab-report.created`, `imaging-report.created` events

## Phase 4 - Consent and notifications

- [x] Permission request create/list/detail/approve/reject
- [x] Record sharing create/list/detail/revoke with access tokens
- [x] Audit log for sensitive consent actions
- [x] Notification list, filters, unread count, mark read, read all
- [x] RabbitMQ consumers in notification and analytics services
- [x] Demo requests, shares, audit entries and notifications seeded

## Phase 5 - Analytics and operations

- [x] Reports API: overview, monthly visits, record distribution, departments, diagnoses
- [x] Event ingestion in analytics
- [x] Actuator health and info on every service
- [x] CI: `mvn verify`
- [x] Runbooks and production checklist
- [x] Gateway CORS and route configuration through environment variables

## Definition of done

1. `mvn -B clean verify` succeeds on JDK 21.
2. `docker compose -f infra/docker-compose.yml up --build` starts all services healthy.
3. Demo login from the existing Next.js app succeeds and sets the auth cookie.
4. Every endpoint in [api/endpoints.md](api/endpoints.md) matches the implementation.
5. New events are documented in [events/events.md](events/events.md).
6. Security checklist reviewed for any new endpoint.

## Future work

See [roadmap.md](roadmap.md) for production hardening (MinIO, Keycloak/OIDC, Eureka, Kubernetes, observability, FHIR interoperability).
