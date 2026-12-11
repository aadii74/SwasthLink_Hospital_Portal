# API conventions

## Base URL

- Local gateway: `http://localhost:8080`
- Direct service (development only): `http://localhost:8081..8086`

The Next.js app uses `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080`.

## Authentication

Protected endpoints accept either:

- `Cookie: access_token=<jwt>` (set by login), or
- `Authorization: Bearer <jwt>`.

Public endpoints are listed in [security.md](../architecture/security.md).

## Content types

- JSON requests: `Content-Type: application/json`
- Registration: `multipart/form-data`
- File upload: `multipart/form-data` with field `file`
- File download: response includes `Content-Disposition: attachment; filename="..."`

## Naming

- JSON fields are `camelCase`.
- IDs are opaque strings (`PAT001`, `PRE001`, UUIDs for new rows).
- Dates: `YYYY-MM-DD`. Timestamps: ISO-8601 UTC (`2026-12-01T09:40:00Z`).
- Status values are upper camel case (`Active`, `Pending`, `Approved`).

## Success responses

| Operation | Status | Body |
|---|---|---|
| List | 200 | `PageResponse` or array |
| Get | 200 | Resource |
| Create | 201 | Created resource + `Location` header |
| Update | 200 | Updated resource |
| Delete / revoke | 204 or 200 | empty or message |
| Action (approve/reject) | 200 | Updated resource |

## Error responses

Errors use RFC 9457 `ProblemDetail` plus a `message` property for the existing frontend client:

```json
{
  "type": "about:blank",
  "title": "Validation failed",
  "status": 400,
  "detail": "phone: must be a 10 digit number",
  "message": "phone: must be a 10 digit number",
  "instance": "/api/patients",
  "timestamp": "2026-12-01T10:00:00Z"
}
```

| Status | Meaning |
|---|---|
| 400 | Validation or malformed request |
| 401 | Missing, invalid or expired token |
| 403 | Authenticated but not allowed |
| 404 | Resource not found in this hospital |
| 409 | Duplicate or conflicting state |
| 503 | Dependency unavailable |

## Pagination

All list endpoints accept `page` (default `0`) and `size` (default `20`, max `100`) and return:

```json
{
  "content": [],
  "page": 0,
  "size": 20,
  "totalElements": 0,
  "totalPages": 0
}
```

## Search and filters

- `search`: case-insensitive partial match on the documented fields.
- `status`: exact match.
- Additional filters are documented per endpoint.

## Versioning

The current contract is unversioned (`/api/...`) to match the Next.js client. Breaking changes must introduce `/api/v2/...`; additive fields are allowed at any time. Clients must ignore unknown fields.

## Idempotency and retries

Not implemented in this iteration. Event publishers log and continue on broker failure; the transactional outbox is tracked in the roadmap.
