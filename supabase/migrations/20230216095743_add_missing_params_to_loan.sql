alter table "public"."loan" add column "paid_at" timestamp with time zone;

alter table "public"."loan" add column "paid_by_id" uuid;

alter table "public"."loan" add constraint "loan_paid_by_id_fkey" FOREIGN KEY (paid_by_id) REFERENCES member(id) not valid;

alter table "public"."loan" validate constraint "loan_paid_by_id_fkey";


