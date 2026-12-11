create table permission_requests (
    id varchar(64) primary key,
    hospital_id varchar(64) not null,
    requester_hospital_id varchar(64),
    requester varchar(255) not null,
    requester_doctor varchar(255),
    patient_id varchar(64),
    patient_name varchar(255) not null,
    access_type varchar(64) not null,
    records varchar(500),
    requested_on date not null,
    requested_at varchar(16),
    status varchar(32) not null,
    responded_at timestamptz,
    created_at timestamptz not null,
    updated_at timestamptz not null
);

create index idx_permission_requests_hospital on permission_requests (hospital_id);
create index idx_permission_requests_status on permission_requests (hospital_id, status);

create table shares (
    id varchar(64) primary key,
    hospital_id varchar(64) not null,
    record_name varchar(255) not null,
    record_type varchar(64),
    patient_id varchar(64),
    patient_name varchar(255) not null,
    shared_with varchar(255) not null,
    permission varchar(64) not null,
    shared_on date not null,
    expires_on date not null,
    status varchar(32) not null,
    access_token varchar(64) not null unique,
    revoked_at timestamptz,
    created_at timestamptz not null,
    updated_at timestamptz not null
);

create index idx_shares_hospital on shares (hospital_id);
create index idx_shares_status on shares (hospital_id, status);

create table audit_logs (
    id bigserial primary key,
    hospital_id varchar(64) not null,
    actor varchar(255) not null,
    action varchar(128) not null,
    detail varchar(1000),
    created_at timestamptz not null
);

create index idx_audit_logs_hospital on audit_logs (hospital_id, created_at desc);
