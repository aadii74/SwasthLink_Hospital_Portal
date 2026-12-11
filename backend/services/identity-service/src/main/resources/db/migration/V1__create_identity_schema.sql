create table hospitals (
    id varchar(64) primary key,
    hospital_name varchar(255) not null,
    address varchar(500),
    hfr_id varchar(64) not null unique,
    owner_name varchar(255) not null,
    owner_aadhaar_last4 varchar(4) not null,
    owner_aadhaar_hash varchar(64) not null,
    email varchar(255) not null unique,
    phone varchar(32) not null unique,
    password_hash varchar(100) not null,
    status varchar(32) not null,
    kirayanama_path varchar(500),
    website varchar(255),
    about varchar(2000),
    logo_url varchar(500),
    notify_permission_requests boolean not null default true,
    notify_record_sharing boolean not null default true,
    notify_lab_results boolean not null default true,
    notify_weekly_summary boolean not null default false,
    created_at timestamp with time zone not null,
    updated_at timestamp with time zone not null,
    verified_at timestamp with time zone
);

create table otp_codes (
    id bigserial primary key,
    hospital_id varchar(64) not null,
    purpose varchar(32) not null,
    code_hash varchar(100) not null,
    sent_at timestamp with time zone not null,
    expires_at timestamp with time zone not null,
    attempts integer not null default 0,
    consumed boolean not null default false,
    constraint uq_otp_hospital_purpose unique (hospital_id, purpose)
);

create index idx_otp_hospital_purpose on otp_codes (hospital_id, purpose);
