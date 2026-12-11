# Production checklist

## Configuration

- [ ] `JWT_SECRET` is a random 256-bit value from a secret manager.
- [ ] `OTP_EXPOSE=false`.
- [ ] `SWASTHLINK_AUTH_COOKIE_SECURE=true` and HTTPS terminated at the edge.
- [ ] `SWASTHLINK_OTP_STORE=redis` with a managed Redis instance.
- [ ] `SWASTHLINK_EVENTS_ENABLED=true` with a durable broker.
- [ ] `FRONTEND_ORIGIN` is the exact production origin; no wildcard with credentials.
- [ ] Database credentials are unique per service and least-privileged.
- [ ] `AADHAAR_HASH_PEPPER` is set and stored separately from the database.

## Data and storage

- [ ] Separate PostgreSQL instances or schemas with per-service users.
- [ ] Automated backups and restore drills for every database.
- [ ] Upload storage moved to MinIO/S3 with encryption and lifecycle rules (roadmap).
- [ ] KYC documents encrypted at rest and access-audited.

## Security

- [ ] Rate limiting on `/api/hospital/login`, `/otp/*`, `/password/*` and registration.
- [ ] Account lockout or progressive delay after failed logins.
- [ ] CSRF review if the cookie policy changes from `SameSite=Lax`.
- [ ] Dependency and container scanning in CI.
- [ ] Penetration test covering tenancy isolation (hospital A cannot read hospital B).
- [ ] Audit log retention and SIEM export agreed with compliance.

## Observability

- [ ] Metrics scraped from `/actuator/prometheus` (enable Micrometer registry).
- [ ] Centralized logs with request correlation ids.
- [ ] Alerts: service down, 5xx rate, DB connections, queue depth, login failures.
- [ ] Tracing for gateway -> service requests (OpenTelemetry).

## Deployment

- [ ] Rolling or blue/green deployment per service.
- [ ] Flyway migrations are backward compatible for one release.
- [ ] Health/readiness probes configured.
- [ ] Rollback plan tested.
- [ ] Runbooks updated and linked from the release notes.
