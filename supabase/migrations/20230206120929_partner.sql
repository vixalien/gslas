create table "public"."partner" (
    "id" uuid not null default uuid_generate_v4(),
    "names" character varying not null,
    "email" character varying,
    "phone" character varying not null,
    "gender" character varying not null,
    "active" boolean not null default false,
    "activated_at" timestamp with time zone,
    "activated_by_id" uuid,
    "terminated" boolean not null default false,
    "terminated_at" timestamp with time zone,
    "terminated_by_id" uuid,
    "created_at" timestamp with time zone default now()
);


CREATE UNIQUE INDEX partner_pkey ON public.partner USING btree (id);

alter table "public"."partner" add constraint "partner_pkey" PRIMARY KEY using index "partner_pkey";

alter table "public"."partner" add constraint "partner_activated_by_id_fkey" FOREIGN KEY (activated_by_id) REFERENCES partner(id) not valid;

alter table "public"."partner" validate constraint "partner_activated_by_id_fkey";

alter table "public"."partner" add constraint "partner_terminated_by_id_fkey" FOREIGN KEY (terminated_by_id) REFERENCES partner(id) not valid;

alter table "public"."partner" validate constraint "partner_terminated_by_id_fkey";


