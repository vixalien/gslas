import type { Tables } from "~/lib/supabase";

export const memberSelect =
  "id,names,phone,email,idcard,gender,active,terminated,group_id,created_at,group!group_id(name,id,terminated)";

export type BaseGroupProps = "id" | "name" | "terminated";

export type RawMember = Tables["member"]["Row"];
export type Group = Tables["group"]["Row"];
export type BaseGroup = Pick<Group, BaseGroupProps>;

export type Member<
  GroupProps extends keyof Group = BaseGroupProps,
> =
  & Omit<RawMember, "group">
  & {
    group: Pick<Group, GroupProps>;
  };

export type OptMember<
  GroupProps extends keyof Group = BaseGroupProps,
> =
  & Omit<RawMember, "group">
  & {
    group?: Pick<Group, GroupProps>;
  };
