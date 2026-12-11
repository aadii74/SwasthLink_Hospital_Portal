# C4 - System Context

```mermaid
C4Context
    title SwasthLink - System Context

    Person(admin, "Hospital Administrator", "Manages patients, doctors, records, prescriptions and sharing.")
    Person(receiving, "Receiving Hospital", "Requests and consumes shared patient records.")
    Person(patient, "Patient", "Owns the medical data and grants consent (future portal).")

    System(swasthlink, "SwasthLink Platform", "Hospital dashboard (Next.js) and microservices backend (Spring Boot).")

    System_Ext(hfr, "HFR Registry", "Government Hospital Facility Registry used to validate HFR IDs (future integration).")
    System_Ext(mail, "Email / SMS Provider", "Delivers OTPs and notifications (future integration; OTPs are logged locally).")

    Rel(admin, swasthlink, "Uses dashboard over HTTPS")
    Rel(receiving, swasthlink, "Requests record access and receives shares")
    Rel(patient, swasthlink, "Grants or revokes consent (future)")
    Rel(swasthlink, hfr, "Validates facility identifiers (future)")
    Rel(swasthlink, mail, "Sends OTPs and alerts (future)")
```

## Scope

In scope: hospital onboarding and authentication, patient and doctor directories, clinical records, prescriptions, lab and imaging reports, consent requests, record sharing, notifications and reporting.

Out of scope for this iteration: patient-facing portal, appointments, billing, insurance claims, FHIR interoperability, ABDM/ABHA integration.
