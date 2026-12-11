# ADR-0005: RabbitMQ topic exchange for domain events

- Status: Accepted
- Date: 2026-12-01

## Context

Notifications and analytics must react to clinical and consent activity without coupling write paths to read models. Kafka is heavier to operate for the current scale and local development.

## Decision

Publish `DomainEvent` JSON messages to a RabbitMQ topic exchange `swasthlink.events`, with the event type as the routing key. Notification and analytics services declare durable queues bound to the relevant keys. Publishing is behind `SWASTHLINK_EVENTS_ENABLED`; when disabled, a no-op publisher is used so services run without a broker.

## Consequences

### Positive

- Loose coupling and independent scaling of consumers.
- Simple local setup and management UI.
- Safe local startup without the broker.

### Negative

- At-most-once publishing in this iteration; the transactional outbox pattern is a roadmap item.
- No schema registry; event contracts are documented in `docs/events/`.

### Neutral

- Kafka can replace RabbitMQ behind the `EventPublisher` abstraction if volume requires it.
