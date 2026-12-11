# ADR-0003: Static gateway routing for the first deployment

- Status: Accepted
- Date: 2026-12-01

## Context

Service discovery adds a registry, health propagation and extra failure modes. The first deployment targets a single Docker Compose environment where service names resolve through Docker DNS.

## Decision

Use Spring Cloud Gateway with routes configured from environment variables (`IDENTITY_URI`, `DIRECTORY_URI`, ...). Defaults point to `localhost` for local runs; Compose overrides them with service DNS names. No Eureka or Consul in this release.

## Consequences

### Positive

- One fewer moving part to operate and debug.
- Deterministic routing and simple health checks.
- Easy migration later: routes are centralized in `application.yml`.

### Negative

- No automatic instance discovery or client-side load balancing.
- Scaling a service requires updating the route or adding a load balancer.

### Neutral

- When deployed to Kubernetes, service DNS provides discovery; an Ingress can replace the gateway if desired.
