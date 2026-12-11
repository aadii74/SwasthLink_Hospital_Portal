# Security model

## Authentication

- **Algorithm**: JWT HS256, signed with `JWT_SECRET` (minimum 32 bytes).
- **Claims**: `sub` (hospital id), `hospitalName`, `role`, `email`, `iat`, `exp`.
- **Transport**: `Set-Cookie: access_token=...; HttpOnly; SameSite=Lax; Path=/` on login. The token is also returned in the login JSON for non-browser clients.
- **Validation**: every service runs `JwtAuthFilter` from `common-web`. It accepts the `access_token` cookie or `Authorization: Bearer <token>`.
- **Expiry**: 24 hours by default (`SWASTHLINK_AUTH_TOKEN_TTL_MINUTES`). Logout clears the cookie; a server-side denylist is a roadmap item.
- **Passwords**: BCrypt via `spring-security-crypto`; registration enforces length, letter, digit and symbol.

## Authorization and tenancy

- All protected controllers read `hospitalId` from a validated request attribute, never from the payload.
- Every repository query is filtered by `hospitalId`.
- Roles are stored but the current release only issues `HOSPITAL_ADMIN`; role checks are enforced where a future role would matter.
- Services trust tokens, not gateway headers. Services can be called directly without weakening tenancy.

## Public endpoints

Only these paths bypass authentication:

```text
/api/hospital/register
/api/hospital/login
/api/hospital/otp/verify
/api/hospital/otp/resend
/api/hospital/password/forgot
/api/hospital/password/reset
/actuator/health
/actuator/info
/v3/api-docs/**
/swagger-ui/**
/swagger-ui.html
```

Everything else under `/api/**` requires a valid token, including `/api/hospital/logout`.

## OTP handling

- Six digits, 5-minute TTL, single use, 30-second resend cooldown.
- Stored in Redis in Docker (`SWASTHLINK_OTP_STORE=redis`); in-memory fallback for local/tests.
- Delivery is a log adapter in this reference build. `OTP_EXPOSE=true` returns the OTP in the registration/forgot response for demos; **disable in production**.
- OTPs are never persisted in PostgreSQL.

## Sensitive data

- Aadhaar is never stored in clear text: only last four digits plus a SHA-256 hash with `AADHAAR_HASH_PEPPER`.
- KYC files are stored outside the database under `UPLOAD_ROOT/identity/kyc` and are only accessible through authenticated server code.
- Files are validated by size (10 MB default) and content type (PDF, PNG, JPEG, DICOM).
- Record-sharing access tokens are random UUIDs; shares carry an explicit expiry date and can be revoked.

## Audit

`consent-service` records an audit row for every permission decision, share and revoke, including actor hospital, target, action, timestamp and metadata. Database-level immutability and SIEM export remain roadmap items.

## Production checklist (security)

- Replace the JWT secret with a 256-bit random value from a secret manager.
- Set `OTP_EXPOSE=false` and `SWASTHLINK_AUTH_COOKIE_SECURE=true`.
- Enforce HTTPS at the edge; add HSTS.
- Move to Redis-backed OTP only.
- Rotate database, broker and storage credentials; never commit `.env`.
- Add rate limiting for login, OTP and registration at the gateway.
- Review [production-checklist.md](../runbooks/production-checklist.md) before every deployment.
