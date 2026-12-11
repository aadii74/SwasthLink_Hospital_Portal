# C4 - Containers

```mermaid
C4Container
    title SwasthLink - Containers

    Person(admin, "Hospital Administrator")

    Container(web, "Hospital Dashboard", "Next.js 16", "Hospital UI in ../hospital")
    Container(gw, "API Gateway", "Spring Cloud Gateway / WebFlux :8080", "CORS, routing, single origin")

    Container(id, "identity-service", "Spring Boot :8081", "Registration, OTP, login, profile")
    Container(dir, "directory-service", "Spring Boot :8082", "Patients and doctors")
    Container(cli, "clinical-service", "Spring Boot :8083", "Records, prescriptions, lab, imaging")
    Container(con, "consent-service", "Spring Boot :8084", "Permission requests, shares, audit")
    Container(not, "notification-service", "Spring Boot :8085", "In-app notifications")
    Container(ana, "analytics-service", "Spring Boot :8086", "Reports and metrics")

    ContainerDb(pg, "PostgreSQL 16", "One logical database per service")
    ContainerDb(redis, "Redis 7", "OTP and cooldown keys")
    ContainerDb(mq, "RabbitMQ 3", "Topic exchange swasthlink.events")
    ContainerDb(files, "File storage", "Local volume now, MinIO/S3 later")

    Rel(admin, web, "Uses")
    Rel(web, gw, "JSON over HTTP, HttpOnly JWT cookie")

    Rel(gw, id, "/api/hospital/**, /api/hospitals/**")
    Rel(gw, dir, "/api/patients/**, /api/doctors/**")
    Rel(gw, cli, "/api/health-records/**, /api/prescriptions/**, /api/lab-reports/**, /api/imaging-reports/**")
    Rel(gw, con, "/api/permission-requests/**, /api/shares/**, /api/audit-logs/**")
    Rel(gw, not, "/api/notifications/**")
    Rel(gw, ana, "/api/reports/**")

    Rel(id, pg, "uses")
    Rel(dir, pg, "uses")
    Rel(cli, pg, "uses")
    Rel(con, pg, "uses")
    Rel(not, pg, "uses")
    Rel(ana, pg, "uses")
    Rel(id, redis, "OTP with TTL")
    Rel(cli, files, "Uploads and downloads")
    Rel(id, mq, "publishes")
    Rel(dir, mq, "publishes")
    Rel(cli, mq, "publishes")
    Rel(con, mq, "publishes")
    Rel(mq, not, "consumes")
    Rel(mq, ana, "consumes")
```

## Ports

| Container | Local port | Compose service |
|---|---|---|
| Web app | 3000 | external |
| Gateway | 8080 | `api-gateway` |
| Identity | 8081 | `identity-service` |
| Directory | 8082 | `directory-service` |
| Clinical | 8083 | `clinical-service` |
| Consent | 8084 | `consent-service` |
| Notification | 8085 | `notification-service` |
| Analytics | 8086 | `analytics-service` |
| PostgreSQL | 5432 | `postgres` |
| Redis | 6379 | `redis` |
| RabbitMQ | 5672 / 15672 | `rabbitmq` |

## Technology decisions

- Spring Boot 3.5, Java 21, Maven multi-module.
- JPA + Flyway per service; PostgreSQL in runtime, H2 in tests.
- Stateless JWT authentication; no server-side sessions.
- RabbitMQ for asynchronous effects; feature flag `SWASTHLINK_EVENTS_ENABLED`.
- Static gateway routing for the first deployment; see [ADR-0003](../adr/0003-static-gateway-routing.md).
