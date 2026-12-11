# ADR-0001: Adopt a pragmatic microservices architecture

- Status: Accepted
- Date: 2026-12-01

## Context

SwasthLink spans hospital identity, patient and doctor directories, clinical documents, consent and sharing, notifications and reporting. A single deployable would work initially, but the consent/sharing domain has different security and audit requirements and reporting is read-heavy. The team wants independent services without taking on one service per screen.

## Decision

Adopt six bounded services plus an edge gateway:

1. identity-service
2. directory-service
3. clinical-service
4. consent-service
5. notification-service
6. analytics-service
7. api-gateway

The initial deployment is a Maven monorepo with a shared technical library layer. Services communicate synchronously only through the gateway for client traffic; cross-service effects use RabbitMQ events.

## Consequences

### Positive

- Clear ownership of databases and audit boundaries.
- Consent logic is isolated and can be hardened independently.
- Notification and analytics scale without touching clinical write paths.
- Monorepo keeps builds, docs and contracts consistent.

### Negative

- More operational overhead than a modular monolith.
- Eventual consistency for notifications and analytics.
- More configuration and local infrastructure.

### Neutral

- Boundaries may be revisited as usage data arrives; directory-service can be split into patient and doctor services later.

## Alternatives considered

| Option | Why not |
|---|---|
| Modular monolith | Faster to start but does not meet the goal of independently deployable consent and reporting services |
| One service per frontend page | Creates chatty, low-cohesion services and duplicated patient/doctor data |
| Serverless functions | Poor fit for long-lived domain services with relational data and shared transactions |
