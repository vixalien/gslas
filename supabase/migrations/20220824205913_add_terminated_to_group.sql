alter table "public"."group" add column "terminated" boolean not null default false;

alter table "public"."group" add column "terminated_at" timestamp with time zone;

alter table "public"."group" add column "terminated_by_id" bigint;

alter table "public"."group" add constraint "group_terminated_by_fkey" FOREIGN KEY (terminated_by_id) REFERENCES member(id) not valid;

alter table "public"."group" validate constraint "group_terminated_by_fkey";


