# Service catalog

| Service | Owns | Exposes | Publishes | Consumes |
|---|---|---|---|---|
| identity-service | hospitals, credentials, OTPs, profile, preferences | `/api/hospital/*`, `/api/hospitals/me` | `hospital.registered`, `hospital.verified` | - |
| directory-service | patients, doctors | `/api/patients/*`, `/api/doctors/*` | `patient.created`, `doctor.created` | - |
| clinical-service | health records, prescriptions + medicines, lab reports, imaging reports, uploaded files | `/api/health-records/*`, `/api/prescriptions/*`, `/api/lab-reports/*`, `/api/imaging-reports/*` | `health-record.created`, `prescription.created`, `lab-report.created`, `imaging-report.created` | - |
| consent-service | permission requests, shares, audit log | `/api/permission-requests/*`, `/api/shares/*`, `/api/audit-logs` | `permission.requested`, `permission.approved`, `permission.rejected`, `record.shared`, `record.share-revoked` | - |
| notification-service | notifications | `/api/notifications/*` | - | all notification-worthy events |
| analytics-service | report metrics, event log | `/api/reports/*` | - | all events |

## Database ownership

| Database | Owner | Main tables |
|---|---|---|
| `swasthlink_identity` | identity-service | `hospitals` |
| `swasthlink_directory` | directory-service | `patients`, `doctors` |
| `swasthlink_clinical` | clinical-service | `health_records`, `prescriptions`, `prescription_medicines`, `lab_reports`, `imaging_reports` |
| `swasthlink_consent` | consent-service | `permission_requests`, `shares`, `audit_logs` |
| `swasthlink_notifications` | notification-service | `notifications` |
| `swasthlink_analytics` | analytics-service | `visit_metrics`, `record_metrics`, `department_metrics`, `diagnosis_metrics`, `event_log` |

## Shared library boundaries

| Module | Contains | Must not contain |
|---|---|---|
| `common-core` | JWT signing/parsing, event contract, page response, id generator | Spring MVC, servlet APIs, database code |
| `common-web` | JWT servlet filter, error handling, request attribute names | Service-specific business logic |
| `common-events` | RabbitMQ publisher auto-configuration | Event handlers or business decisions |
| `api-gateway` | Routing and CORS only | Business logic, database access |

## Configuration summary

All services read:

| Variable | Default | Meaning |
|---|---|---|
| `JWT_SECRET` | dev secret | HS256 key, at least 32 bytes |
| `SWASTHLINK_EVENTS_ENABLED` | `false` | Enable RabbitMQ publishing/consuming |
| `SPRING_RABBITMQ_HOST` | `localhost` | Broker |
| `SPRING_PROFILES_ACTIVE` | `default` | Runtime profile |

See each service README for service-specific variables.
