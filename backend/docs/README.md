# SwasthLink Backend Documentation

This directory is the source of truth for the backend architecture, API contracts and operations.

## Index

| Area | Document |
|---|---|
| Delivery | [Implementation plan](IMPLEMENTATION-PLAN.md), [Roadmap](roadmap.md) |
| Architecture | [C4 context](architecture/c4-context.md), [C4 containers](architecture/c4-containers.md), [Data flows](architecture/data-flow.md), [Service catalog](architecture/service-catalog.md) |
| Security | [Security model](architecture/security.md) |
| Decisions | [ADR log](adr/0001-adopt-microservices.md) |
| API | [API conventions](api/conventions.md), [Endpoint catalog](api/endpoints.md) |
| Events | [Event catalog](events/events.md), [AsyncAPI](events/asyncapi.yaml) |
| Operations | [Local development](runbooks/local-development.md), [Docker Compose](runbooks/docker-compose.md), [Troubleshooting](runbooks/troubleshooting.md), [Production checklist](runbooks/production-checklist.md) |

## Documentation rules

1. **Same pull request**: a code change that affects behaviour, contracts, configuration or operations updates the matching document in the same PR.
2. **OpenAPI is generated**: every service exposes `/v3/api-docs`; the committed catalog in `api/endpoints.md` is the human summary.
3. **Events are contracts**: any new event updates `events/events.md` and `events/asyncapi.yaml`.
4. **Decisions are recorded**: significant or hard-to-reverse choices get a new ADR numbered sequentially. Never delete an ADR; supersede it.
5. **Diagrams are Mermaid**: they live in Markdown and are reviewed like code.
6. **Runbooks are executable**: commands must be copy-paste ready and verified against the repository.
7. **No secrets in docs**: use environment variable names and `.env.example`.

## Templates

- ADR template: [adr/template.md](adr/template.md)
- Service README sections: purpose, responsibilities, API, data, events, configuration, run and test.
