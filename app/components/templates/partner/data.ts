import type { Tables } from "~/lib/supabase";

export const partnerSelect =
  "id,names,phone,email,gender,active,terminated,created_at";

export type Partner = Tables["partner"]["Row"];
