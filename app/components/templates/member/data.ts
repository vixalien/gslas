import type { Tables } from "~/lib/supabase";

export const memberSelect =
  "id,names,phone,email,idcard,gender,active,terminated,group_id,created_at,leader,group!group_id(name,id,terminated)";

export type BaseGroupProps = "id" | "name" | "terminated";

export type Member = Tables["member"]["Row"];
export type Group = Tables["group"]["Row"];
export type BaseGroup = Pick<Group, BaseGroupProps>;

export type GroupWithMemberIds = Group & {
  members: Pick<Member, "id">[];
};

export type MemberWithGroup<
  GroupProps extends keyof Group = BaseGroupProps,
> =
  & Omit<Member, "group">
  & {
    group: Pick<Group, GroupProps>;
  };

export type MemberWithOptGroup<
  GroupProps extends keyof Group = BaseGroupProps,
> =
  & Omit<Member, "group">
  & {
    group?: Pick<Group, GroupProps>;
  };
