create table analytics_overview (
    hospital_id varchar(64) primary key,
    total_patients bigint not null default 0,
    active_doctors bigint not null default 0,
    prescriptions bigint not null default 0,
    health_records bigint not null default 0,
    lab_reports bigint not null default 0,
    imaging_reports bigint not null default 0,
    updated_at timestamptz not null
);

create table monthly_visits (
    id bigserial primary key,
    hospital_id varchar(64) not null,
    month_label varchar(16) not null,
    visits integer not null,
    sort_order integer not null
);

create index idx_monthly_visits_hospital on monthly_visits (hospital_id, sort_order);

create table record_distribution (
    id bigserial primary key,
    hospital_id varchar(64) not null,
    label varchar(128) not null,
    record_count integer not null default 0,
    color varchar(32) not null,
    sort_order integer not null
);

create index idx_record_distribution_hospital on record_distribution (hospital_id, sort_order);

create table department_activity (
    id bigserial primary key,
    hospital_id varchar(64) not null,
    name varchar(128) not null,
    doctors integer not null default 0,
    patients integer not null default 0,
    prescriptions integer not null default 0,
    trend double precision not null default 0,
    sort_order integer not null
);

create index idx_department_activity_hospital on department_activity (hospital_id, sort_order);

create table top_diagnoses (
    id bigserial primary key,
    hospital_id varchar(64) not null,
    name varchar(128) not null,
    occurrences integer not null default 0,
    sort_order integer not null
);

create index idx_top_diagnoses_hospital on top_diagnoses (hospital_id, sort_order);

create table analytics_events (
    id bigserial primary key,
    event_id varchar(64) not null unique,
    type varchar(128) not null,
    hospital_id varchar(64) not null,
    occurred_at timestamptz not null,
    consumed_at timestamptz not null,
    payload text
);

create index idx_analytics_events_hospital on analytics_events (hospital_id, occurred_at desc);
