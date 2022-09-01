import type { Tables } from "~/lib/supabase";
import type { Group, RawMember } from "../member/data";
export type {
  BaseGroup,
  BaseGroupProps,
  Group,
  RawMember,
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
  members?: RawMember[];
};

export type InsertGroup = Tables["group"]["Insert"];
