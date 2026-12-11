# Endpoint catalog

All endpoints are reached through the gateway at `http://localhost:8080`. "Auth" means a valid JWT cookie or Bearer token is required.

## identity-service (8081)

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/hospital/register` | no | Register a hospital (multipart: hospitalName, address, hfrId, ownerName, ownerAadhaar, email, phone, password, kirayanama) |
| POST | `/api/hospital/login` | no | Login with `{identifier, password}`; sets `access_token` cookie |
| POST | `/api/hospital/otp/verify` | no | `{identifier, otp}` verifies registration |
| POST | `/api/hospital/otp/resend` | no | `{identifier}` resends registration OTP |
| POST | `/api/hospital/password/forgot` | no | `{identifier}` sends reset OTP |
| POST | `/api/hospital/password/reset` | no | `{identifier, otp, newPassword}` |
| POST | `/api/hospital/logout` | yes | Clears the auth cookie |
| GET | `/api/hospitals/me` | yes | Current hospital profile |
| PUT | `/api/hospitals/me` | yes | Update profile fields |
| GET | `/api/hospitals/me/preferences` | yes | Notification preferences |
| PUT | `/api/hospitals/me/preferences` | yes | Update notification preferences |

## directory-service (8082)

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/patients` | yes | `search`, `status`, `page`, `size` |
| GET | `/api/patients/{id}` | yes | Patient details |
| POST | `/api/patients` | yes | Create patient (201) |
| PUT | `/api/patients/{id}` | yes | Update patient |
| DELETE | `/api/patients/{id}` | yes | Delete patient (204) |
| GET | `/api/patients/stats` | yes | `{total, active, pending, newThisMonth}` |
| GET | `/api/doctors` | yes | `search`, `department`, `status`, `page`, `size` |
| GET | `/api/doctors/{id}` | yes | Doctor details |
| POST | `/api/doctors` | yes | Create doctor (201) |
| PUT | `/api/doctors/{id}` | yes | Update doctor |
| DELETE | `/api/doctors/{id}` | yes | Delete doctor (204) |
| GET | `/api/doctors/stats` | yes | `{total, active, inactive, departments}` |

## clinical-service (8083)

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/health-records` | yes | `search`, `type`, `status`, `patientId`, `page`, `size` |
| GET | `/api/health-records/{id}` | yes | Details |
| POST | `/api/health-records` | yes | Create |
| PUT | `/api/health-records/{id}` | yes | Update |
| DELETE | `/api/health-records/{id}` | yes | Delete |
| POST | `/api/health-records/{id}/document` | yes | Upload document (`file`) |
| GET | `/api/health-records/{id}/document` | yes | Download document |
| GET | `/api/prescriptions` | yes | `search`, `status`, `type`, `patientId`, `page`, `size` |
| GET | `/api/prescriptions/{id}` | yes | Details including medicines |
| POST | `/api/prescriptions` | yes | Create with `medicines[]` |
| PUT | `/api/prescriptions/{id}` | yes | Replace prescription and medicines |
| DELETE | `/api/prescriptions/{id}` | yes | Delete |
| GET | `/api/lab-reports` | yes | `search`, `status`, `category`, `page`, `size` |
| GET | `/api/lab-reports/{id}` | yes | Details |
| POST | `/api/lab-reports` | yes | Create |
| PUT | `/api/lab-reports/{id}` | yes | Update |
| DELETE | `/api/lab-reports/{id}` | yes | Delete |
| POST | `/api/lab-reports/{id}/file` | yes | Upload report file |
| GET | `/api/lab-reports/{id}/file` | yes | Download report file |
| GET | `/api/imaging-reports` | yes | `search`, `status`, `modality`, `page`, `size` |
| GET | `/api/imaging-reports/{id}` | yes | Details |
| POST | `/api/imaging-reports` | yes | Create |
| PUT | `/api/imaging-reports/{id}` | yes | Update |
| DELETE | `/api/imaging-reports/{id}` | yes | Delete |
| POST | `/api/imaging-reports/{id}/file` | yes | Upload scan file |
| GET | `/api/imaging-reports/{id}/file` | yes | Download scan file |

## consent-service (8084)

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/permission-requests` | yes | `search`, `status`, `accessType`, `page`, `size` |
| GET | `/api/permission-requests/{id}` | yes | Details |
| POST | `/api/permission-requests` | yes | Create request; requester is the authenticated hospital |
| POST | `/api/permission-requests/{id}/approve` | yes | Approve pending request |
| POST | `/api/permission-requests/{id}/reject` | yes | Reject pending request |
| GET | `/api/shares` | yes | `search`, `status`, `page`, `size` |
| GET | `/api/shares/{id}` | yes | Share details incl. access token |
| POST | `/api/shares` | yes | Create share with expiry |
| POST | `/api/shares/{id}/revoke` | yes | Revoke active share |
| GET | `/api/audit-logs` | yes | Latest 100 audit entries for this hospital |

## notification-service (8085)

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/notifications` | yes | `filter=all|unread|request|record|prescription|system|alert`, `page`, `size` |
| GET | `/api/notifications/unread-count` | yes | `{unread}` |
| PATCH | `/api/notifications/{id}/read` | yes | Mark one as read |
| POST | `/api/notifications/read-all` | yes | Mark all as read |

## analytics-service (8086)

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/reports/overview` | yes | KPI cards |
| GET | `/api/reports/visits` | yes | Monthly visits for the chart |
| GET | `/api/reports/distribution` | yes | Record type distribution |
| GET | `/api/reports/departments` | yes | Department activity table |
| GET | `/api/reports/diagnoses` | yes | Top diagnoses |
| GET | `/api/reports/events` | yes | Recent consumed domain events (limit 50) |

## Operational endpoints

Every service exposes `/actuator/health` and `/actuator/info` (public). Swagger UI is available per service at `/swagger-ui.html`.
