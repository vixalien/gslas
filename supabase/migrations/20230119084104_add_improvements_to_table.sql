alter table "public"."group" add column "established" date;

alter table "public"."group" add column "last_payout" date;

alter table "public"."group" add column "next_payout" date;

alter table "public"."group" add column "shareouts" smallint not null default '0'::smallint;

alter table "public"."member" add column "cell" character varying not null default ''::character varying;

alter table "public"."member" add column "country" character varying not null default ''::character varying;

alter table "public"."member" add column "district" character varying not null default ''::character varying;

alter table "public"."member" add column "joined" date;

alter table "public"."member" add column "province" character varying not null default ''::character varying;

alter table "public"."member" add column "sector" character varying not null default ''::character varying;

alter table "public"."member" add column "village" character varying not null default ''::character varying;


