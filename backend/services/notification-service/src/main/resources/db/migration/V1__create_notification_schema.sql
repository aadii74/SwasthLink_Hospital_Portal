create table notifications (
    id bigserial primary key,
    hospital_id varchar(64) not null,
    type varchar(32) not null,
    title varchar(255) not null,
    description varchar(1000),
    is_unread boolean not null default true,
    created_at timestamptz not null
);

create index idx_notifications_hospital on notifications (hospital_id, created_at desc);
create index idx_notifications_unread on notifications (hospital_id, is_unread);
