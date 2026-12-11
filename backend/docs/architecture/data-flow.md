# Data flows

## 1. Hospital registration and verification

```mermaid
sequenceDiagram
    actor H as Hospital Admin
    participant W as Next.js
    participant G as Gateway
    participant I as identity-service
    participant DB as PostgreSQL
    participant R as Redis
    participant L as Log / Mail adapter

    H->>W: Submit registration + KYC file
    W->>G: POST /api/hospital/register (multipart)
    G->>I: forward
    I->>I: validate fields, duplicates, password policy
    I->>I: store KYC under uploads/identity, hash Aadhaar
    I->>DB: insert hospital (PENDING_VERIFICATION)
    I->>R: otp:verify:<hospitalId> (TTL 5 min)
    I->>L: deliver OTP (logged in demo)
    I-->>W: message + hospitalId (+ devOtp when enabled)
    H->>W: Enter OTP
    W->>G: POST /api/hospital/otp/verify
    G->>I: forward
    I->>R: read + delete OTP
    I->>DB: status = ACTIVE
    I-->>W: verified
```

## 2. Login and authenticated request

```mermaid
sequenceDiagram
    actor H as Hospital Admin
    participant W as Next.js
    participant G as Gateway
    participant I as identity-service
    participant S as any service
    participant DB as service database

    H->>W: email/phone + password
    W->>G: POST /api/hospital/login (credentials: include)
    G->>I: forward
    I->>DB: load hospital, verify BCrypt hash
    I-->>W: Set-Cookie access_token (HttpOnly) + JSON
    W->>G: GET /api/patients (cookie)
    G->>S: forward cookie
    S->>S: JwtAuthFilter validates token
    S->>DB: query WHERE hospital_id = token.hospitalId
    S-->>W: scoped data
```

## 3. Record sharing and consent

```mermaid
sequenceDiagram
    participant RH as Receiving hospital
    participant C as consent-service
    participant DB as consent DB
    participant MQ as RabbitMQ
    participant N as notification-service

    RH->>C: POST /api/permission-requests
    C->>DB: store Pending request
    C->>MQ: permission.requested
    MQ->>N: create notification
    Note over C: Owning hospital approves
    C->>DB: status=Approved, audit entry
    C->>MQ: permission.approved
    Note over C: Owner shares a record
    C->>DB: share + accessToken + expiry
    C->>MQ: record.shared
    MQ->>N: create notification
```

## 4. Clinical event to analytics

```mermaid
flowchart LR
    CLI["clinical-service"] -->|prescription.created| EX{{"swasthlink.events"}}
    DIR["directory-service"] -->|patient.created| EX
    CON["consent-service"] -->|permission.approved| EX
    EX --> NQ["notifications.queue"]
    EX --> AQ["analytics.queue"]
    NQ --> NOT["notification-service"]
    AQ --> ANA["analytics-service"]
```

## Tenancy rule

Every table has a `hospital_id` column. Repositories always receive `hospitalId` from the JWT through `@RequestAttribute`. No endpoint accepts a hospital id from the request body or query string.
