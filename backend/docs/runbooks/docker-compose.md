# Docker Compose runbook

## Services and ports

| Service | Container | Port |
|---|---|---|
| api-gateway | swasthlink-api-gateway | 8080 |
| identity-service | swasthlink-identity | 8081 |
| directory-service | swasthlink-directory | 8082 |
| clinical-service | swasthlink-clinical | 8083 |
| consent-service | swasthlink-consent | 8084 |
| notification-service | swasthlink-notification | 8085 |
| analytics-service | swasthlink-analytics | 8086 |
| postgres | swasthlink-postgres | 5432 |
| redis | swasthlink-redis | 6379 |
| rabbitmq | swasthlink-rabbitmq | 5672, 15672 |

## Common commands

```bash
# Start everything
docker compose --env-file .env -f infra/docker-compose.yml up --build -d

# Status
docker compose -f infra/docker-compose.yml ps

# Logs for one service
docker compose -f infra/docker-compose.yml logs -f identity-service

# Rebuild one service
docker compose -f infra/docker-compose.yml build identity-service
docker compose -f infra/docker-compose.yml up -d identity-service

# Stop
docker compose -f infra/docker-compose.yml down

# Stop and delete volumes (databases, uploads)
docker compose -f infra/docker-compose.yml down -v
```

## Startup order

1. PostgreSQL, Redis and RabbitMQ start with health checks.
2. Services start after dependencies are healthy.
3. The gateway routes to service DNS names (`http://identity-service:8081`, ...).

## Databases

`infra/postgres/init.sql` creates one database per service on first initialization. To recreate, remove the `postgres-data` volume.

## Uploads

Clinical and identity uploads use the `uploads` named volume mounted at `/app/uploads`. Removing volumes deletes uploaded documents.

## Environment overrides

Use the root `.env` file. Compose reads values such as `JWT_SECRET`, `POSTGRES_PASSWORD`, `RABBITMQ_DEFAULT_USER`, `RABBITMQ_DEFAULT_PASS`, `OTP_EXPOSE`, `SWASTHLINK_EVENTS_ENABLED` and `FRONTEND_ORIGIN`.

## Troubleshooting

- Port already in use: stop the conflicting process or edit the port mapping.
- Service unhealthy: inspect logs; most failures are database connectivity or missing env vars.
- Gateway 502: the target service is not up yet or the `*_URI` variable is wrong.
- No notifications: set `SWASTHLINK_EVENTS_ENABLED=true` and confirm RabbitMQ health.
