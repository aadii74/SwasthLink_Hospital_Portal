# ADR-0002: Database per service

- Status: Accepted
- Date: 2026-12-01

## Context

Services must own their data to evolve independently and to keep consent and clinical data boundaries explicit. A shared schema would couple migrations, releases and access control.

## Decision

Each service owns a dedicated PostgreSQL database:

- `swasthlink_identity`
- `swasthlink_directory`
- `swasthlink_clinical`
- `swasthlink_consent`
- `swasthlink_notifications`
- `swasthlink_analytics`

No service reads another service's tables. Cross-service data is carried in explicit request DTOs (for example a prescription stores `patientName` as a display snapshot) or propagated by events.

## Consequences

### Positive

- Independent migrations and least-privilege database users per service.
- Consent and clinical data cannot be joined accidentally in ad-hoc queries.
- Easier extraction to separate database instances.

### Negative

- Data duplication in read models and snapshots.
- Cross-service reporting requires events or explicit APIs.
- More databases to back up and monitor.

### Neutral

- In the local Compose deployment, all databases live in one PostgreSQL instance for convenience; production should use separate instances or schemas with separate credentials.
