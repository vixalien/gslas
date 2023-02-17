import type { Tables } from "~/lib/supabase";

export const memberSelect = "*,group!group_id(name,id,terminated)" as const;

export const memberWithDataSelect =
  `${memberSelect},contributions:contribution!initiator_id(id,amount,created_at,confirmed),loans:loan!initiator_id(id,amount,created_at,confirmed,paid)` as const;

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

export type MemberWithData = MemberWithGroup & {
  contributions: Pick<
    Tables["contribution"]["Row"],
    "id" | "amount" | "created_at" | "confirmed"
  >[];
  loans: Pick<
    Tables["loan"]["Row"],
    "id" | "amount" | "created_at" | "confirmed" | "paid"
  >[];
};
