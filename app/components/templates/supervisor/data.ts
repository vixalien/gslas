import type { Tables } from "~/lib/supabase";

export const supervisorSelect =
  "id,names,phone,email,idcard,gender,active,terminated,created_at";

export type Supervisor = Tables["supervisor"]["Row"];
