create table health_records (
    id varchar(64) primary key,
    hospital_id varchar(64) not null,
    patient_id varchar(64),
    patient_name varchar(255) not null,
    type varchar(128) not null,
    title varchar(255) not null,
    doctor varchar(255),
    record_date date not null,
    status varchar(32) not null,
    description varchar(4000),
    document_path varchar(500),
    document_name varchar(255),
    document_content_type varchar(128),
    document_size bigint,
    created_at timestamp with time zone not null,
    updated_at timestamp with time zone not null
);

create index idx_health_records_hospital on health_records (hospital_id);

create table prescriptions (
    id varchar(64) primary key,
    hospital_id varchar(64) not null,
    patient_id varchar(64),
    patient_name varchar(255) not null,
    patient_age varchar(32),
    patient_gender varchar(16),
    doctor varchar(255),
    department varchar(255),
    prescription_type varchar(32) not null,
    prescription_date date not null,
    follow_up_date date,
    diagnosis varchar(2000),
    notes varchar(4000),
    status varchar(32) not null,
    created_at timestamp with time zone not null,
    updated_at timestamp with time zone not null
);

create index idx_prescriptions_hospital on prescriptions (hospital_id);

create table prescription_medicines (
    id bigserial primary key,
    prescription_id varchar(64) not null references prescriptions (id) on delete cascade,
    name varchar(255) not null,
    dosage varchar(128),
    frequency varchar(128),
    duration varchar(128),
    instructions varchar(500),
    sort_order integer not null
);

create index idx_prescription_medicines_prescription on prescription_medicines (prescription_id);

create table lab_reports (
    id varchar(64) primary key,
    hospital_id varchar(64) not null,
    patient_id varchar(64),
    patient_name varchar(255) not null,
    test_name varchar(255) not null,
    category varchar(128),
    doctor varchar(255),
    report_date date not null,
    sample_type varchar(64),
    priority varchar(32),
    status varchar(32) not null,
    result varchar(4000),
    attachment_path varchar(500),
    attachment_name varchar(255),
    attachment_content_type varchar(128),
    attachment_size bigint,
    created_at timestamp with time zone not null,
    updated_at timestamp with time zone not null
);

create index idx_lab_reports_hospital on lab_reports (hospital_id);

create table imaging_reports (
    id varchar(64) primary key,
    hospital_id varchar(64) not null,
    patient_id varchar(64),
    patient_name varchar(255) not null,
    scan_name varchar(255) not null,
    modality varchar(64),
    body_part varchar(128),
    doctor varchar(255),
    report_date date not null,
    status varchar(32) not null,
    findings varchar(4000),
    attachment_path varchar(500),
    attachment_name varchar(255),
    attachment_content_type varchar(128),
    attachment_size bigint,
    created_at timestamp with time zone not null,
    updated_at timestamp with time zone not null
);

create index idx_imaging_reports_hospital on imaging_reports (hospital_id);
