import { createClient } from "@supabase/supabase-js";
import "dotenv/config";
import type { Database } from "~/types/supabase";

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!,
);

export type Tables = Database["public"]["Tables"];

export * from "./auth";
export * from "./cookie";
