# Local development runbook

## Requirements

- JDK 21 or newer (the build targets Java 21)
- Maven 3.9+
- Docker Desktop or Docker Engine with Compose v2 (for PostgreSQL, Redis, RabbitMQ)
- The Next.js frontend in `../hospital`

## Option A - full stack with Docker Compose

```bash
cd backend
cp .env.example .env
docker compose --env-file .env -f infra/docker-compose.yml up --build
```

Verify:

```bash
curl -s http://localhost:8080/actuator/health
curl -s http://localhost:8081/actuator/health
curl -s -X POST http://localhost:8080/api/hospital/login \
  -H 'Content-Type: application/json' \
  -d '{"identifier":"demo@citycarehospital.com","password":"Demo@123"}' -i
```

The login response must contain `Set-Cookie: access_token=...`.

Run the frontend:

```bash
cd ../hospital
npm run dev
```

Open `http://localhost:3000/auth/login` and sign in with the demo credentials.

## Option B - services on the host

Start infrastructure only:

```bash
docker compose -f infra/docker-compose.yml up -d postgres redis rabbitmq
```

Then run services in separate terminals:

```bash
mvn -pl services/identity-service -am spring-boot:run
mvn -pl services/directory-service -am spring-boot:run
mvn -pl services/clinical-service -am spring-boot:run
mvn -pl services/consent-service -am spring-boot:run
mvn -pl services/notification-service -am spring-boot:run
mvn -pl services/analytics-service -am spring-boot:run
mvn -pl platform/api-gateway -am spring-boot:run
```

Defaults assume `localhost` for PostgreSQL, Redis and RabbitMQ. See `.env.example` for every variable.

## Build and test

```bash
mvn -B clean verify
```

Tests use the H2 database and do not require Docker. Flyway is disabled in tests and Hibernate creates the schema.

Run one service's tests:

```bash
mvn -pl services/clinical-service -am test
```

## Demo account

```text
Email:    demo@citycarehospital.com
Phone:    +919876543210
Password: Demo@123
Hospital: hsp_demo_001
```

## OTP in development

OTPs are logged by identity-service:

```text
[otp] verification code for demo@example.com is 123456
```

With `OTP_EXPOSE=true` (default in Compose) the code is also returned as `devOtp` in register/forgot responses. This must be disabled in production.

## Database access

```bash
docker exec -it swasthlink-postgres psql -U postgres -d swasthlink_identity
docker exec -it swasthlink-postgres psql -U postgres -d swasthlink_clinical
```

## Resetting local data

```bash
docker compose -f infra/docker-compose.yml down -v
```

This removes all databases, uploads and broker state.
