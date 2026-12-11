create table patients (
    id varchar(64) primary key,
    hospital_id varchar(64) not null,
    name varchar(255) not null,
    phone varchar(32),
    email varchar(255),
    gender varchar(16),
    blood_group varchar(8),
    date_of_birth date,
    address varchar(500),
    registration_date date not null,
    status varchar(32) not null,
    allergies varchar(1000),
    medical_conditions varchar(2000),
    emergency_contact_name varchar(255),
    emergency_contact_phone varchar(32),
    created_at timestamp with time zone not null,
    updated_at timestamp with time zone not null
);

create index idx_patients_hospital on patients (hospital_id);

create table doctors (
    id varchar(64) primary key,
    hospital_id varchar(64) not null,
    name varchar(255) not null,
    email varchar(255),
    phone varchar(32),
    specialization varchar(255),
    qualification varchar(255),
    department varchar(255),
    experience integer,
    status varchar(32) not null,
    gender varchar(16),
    date_of_birth date,
    address varchar(500),
    registration_number varchar(64),
    created_at timestamp with time zone not null,
    updated_at timestamp with time zone not null
);

create index idx_doctors_hospital on doctors (hospital_id);
