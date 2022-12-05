create table "public"."supervisor" (
    "id" uuid not null default uuid_generate_v4(),
    "names" character varying not null,
    "email" character varying,
    "phone" character varying not null,
    "gender" character varying not null,
    "idcard" numeric not null,
    "active" boolean not null default false,
    "activated_at" timestamp with time zone,
    "activated_by_id" uuid,
    "terminated" boolean not null default false,
    "terminated_at" timestamp with time zone,
    "terminated_by_id" uuid,
    "created_at" timestamp with time zone default now()
);


CREATE UNIQUE INDEX supervisor_pkey ON public.supervisor USING btree (id);

alter table "public"."supervisor" add constraint "supervisor_pkey" PRIMARY KEY using index "supervisor_pkey";

alter table "public"."supervisor" add constraint "supervisor_activated_by_id_fkey" FOREIGN KEY (activated_by_id) REFERENCES supervisor(id) not valid;

alter table "public"."supervisor" validate constraint "supervisor_activated_by_id_fkey";

alter table "public"."supervisor" add constraint "supervisor_terminated_by_id_fkey" FOREIGN KEY (terminated_by_id) REFERENCES supervisor(id) not valid;

alter table "public"."supervisor" validate constraint "supervisor_terminated_by_id_fkey";


