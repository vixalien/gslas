import type { Tables } from "~/lib/supabase";
import type { Group, Member } from "../member/data";
export type {
  BaseGroup,
  BaseGroupProps,
  Group,
  Member as RawMember,
} from "../member/data";

export const groupFields = [
  "id",
  "name",
  "district",
  "sector",
  "cell",
  "village",
  "province",
  "phone",
  "email",
  "created_at",
  "country",
  "terminated",
] as const;

export type GroupWithMembers = Group & {
  members?: Member[];
};

export type InsertGroup = Tables["group"]["Insert"];
