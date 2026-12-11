# Troubleshooting

## Build

| Symptom | Cause | Fix |
|---|---|---|
| `invalid target release: 21` | Maven runs on an older JDK | Use JDK 21+ (`java -version`) or set `JAVA_HOME` |
| Dependency resolution failure | No access to Maven Central or a proxy is required | Configure `~/.m2/settings.xml` |
| Tests fail with `Failed to load ApplicationContext` | A test profile is missing H2 or Flyway is enabled | All service tests use `src/test/resources/application-test.yml` |

## Runtime

| Symptom | Cause | Fix |
|---|---|---|
| 401 on every API call | Missing/expired cookie, wrong `JWT_SECRET` between services | Log in again; ensure all services share `JWT_SECRET` |
| 403/CORS error in browser | `FRONTEND_ORIGIN` mismatch or credentials not allowed | Set `FRONTEND_ORIGIN=http://localhost:3000`; gateway must allow credentials |
| Login redirects but next call is anonymous | Cookie not set because login was called on a different host/port | Use the gateway origin consistently (`http://localhost:8080`) |
| `relation "hospitals" does not exist` | Flyway disabled or wrong database | Check `SPRING_DATASOURCE_URL`; Flyway must run on startup |
| `connection refused` to RabbitMQ | Events enabled without broker | Set `SWASTHLINK_EVENTS_ENABLED=false` or start RabbitMQ |
| OTP missing | `OTP_EXPOSE=false` and no mail adapter | Read identity logs; set `OTP_EXPOSE=true` locally |
| File download 404 | File was uploaded before a volume reset | Re-upload the document |

## Checking a service directly

```bash
curl -s http://localhost:8083/actuator/health
curl -s http://localhost:8083/v3/api-docs | head -c 200
```

## Inspecting the database

```bash
docker exec -it swasthlink-postgres psql -U postgres -c '\l'
docker exec -it swasthlink-postgres psql -U postgres -d swasthlink_identity -c 'select id, hospital_name, status from hospitals;'
```

## Inspecting events

Open `http://localhost:15672` and check the `swasthlink.events` exchange, the `notifications.queue` and `analytics.queue` queues and their bindings.

## Resetting everything

```bash
docker compose -f infra/docker-compose.yml down -v
mvn -B clean verify
docker compose --env-file .env -f infra/docker-compose.yml up --build
```
