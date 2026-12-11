# ADR-0004: Stateless JWT delivered as an HttpOnly cookie

- Status: Accepted
- Date: 2026-12-01

## Context

The existing Next.js login uses `credentials: "include"` and expects the backend to establish a session. Health data is sensitive; tokens must not be readable by JavaScript. Services are independently deployable and should not share a session store.

## Decision

Issue a signed JWT on successful login and deliver it as an `HttpOnly`, `SameSite=Lax` cookie. Services validate the token with the shared signing secret. The token is also returned in the login response for API clients. Logout clears the cookie.

## Consequences

### Positive

- No server-side session storage; services remain stateless.
- No token exposure to browser JavaScript.
- Works with the existing frontend without changes.

### Negative

- Logout cannot revoke an already issued token without a denylist (roadmap).
- The cookie approach requires correct CORS `allowCredentials` and cookie settings.
- Symmetric signing requires sharing the secret across services; asymmetric keys are a roadmap item.

### Neutral

- CSRF is mitigated by `SameSite=Lax` and JSON-only APIs; a CSRF token should be added if cross-site embedding is introduced.
