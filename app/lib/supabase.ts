import { createClient } from "@supabase/supabase-js";
import type { Database } from "~/types/supabase";

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!,
);

export type Tables = Database["public"]["Tables"];
