# Domain events

## Envelope

Every event is a `DomainEvent` JSON object:

```json
{
  "eventId": "3f6f0d9e-2a1c-4a43-b8f2-1a9a3f2b6c11",
  "type": "prescription.created",
  "hospitalId": "hsp_demo_001",
  "occurredAt": "2026-12-01T10:15:30Z",
  "data": {
    "prescriptionId": "PRE001",
    "patientName": "Rahul Sharma",
    "doctor": "Dr. Amit Sharma",
    "status": "Active"
  }
}
```

## Broker topology

| Item | Value |
|---|---|
| Exchange | `swasthlink.events` (topic, durable) |
| Routing key | event `type` |
| Notifications queue | `notifications.queue` bound to `#` |
| Analytics queue | `analytics.queue` bound to `#` |
| Dead letter | roadmap (not configured yet) |
| Feature flag | `SWASTHLINK_EVENTS_ENABLED=true` |

## Catalog

| Event | Producer | Consumers | Data fields |
|---|---|---|---|
| `hospital.registered` | identity | notification | `hospitalId`, `hospitalName`, `email` |
| `hospital.verified` | identity | notification | `hospitalId`, `hospitalName` |
| `patient.created` | directory | notification, analytics | `patientId`, `name`, `status` |
| `doctor.created` | directory | notification, analytics | `doctorId`, `name`, `department` |
| `health-record.created` | clinical | notification, analytics | `recordId`, `patientName`, `type`, `title`, `status` |
| `prescription.created` | clinical | notification, analytics | `prescriptionId`, `patientName`, `doctor`, `status` |
| `lab-report.created` | clinical | notification, analytics | `reportId`, `patientName`, `testName`, `status` |
| `imaging-report.created` | clinical | notification, analytics | `reportId`, `patientName`, `scanName`, `status` |
| `permission.requested` | consent | notification | `requestId`, `requester`, `patientName`, `accessType` |
| `permission.approved` | consent | notification, analytics | `requestId`, `requester`, `patientName` |
| `permission.rejected` | consent | notification | `requestId`, `requester`, `patientName` |
| `record.shared` | consent | notification, analytics | `shareId`, `recordName`, `patientName`, `sharedWith`, `expiresOn` |
| `record.share-revoked` | consent | notification | `shareId`, `recordName`, `sharedWith` |

## Consumer behavior

- **notification-service**: creates one notification per event, mapping type and description. Failures are logged; messages are acknowledged by default (at-most-once).
- **analytics-service**: stores the event in `event_log` for audit and increments counters used by future dashboards.

## Contract rules

1. Adding fields is non-breaking; removing or renaming requires a new event type.
2. `eventId` is the idempotency key.
3. `hospitalId` must always be present.
4. Consumers must tolerate unknown `data` fields.
5. The AsyncAPI file is updated in the same PR as any event change.
