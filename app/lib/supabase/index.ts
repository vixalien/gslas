import { createServerClient } from "@supabase/auth-helpers-remix";
import { createClient } from "@supabase/supabase-js";
import "dotenv/config";
import type { Database } from "~/types/supabase";

// export const supabase = createClient<Database>(
//   process.env.SUPABASE_URL!,
//   process.env.SUPABASE_ANON_KEY!,
// );

export type Tables = Database["public"]["Tables"];

export type Functions = Database["public"]["Functions"];

export * from "./auth";
export * from "./cookie";

export const supabaseClient = (request: Request) => {
  const response = new Response();

  const supabase = createServerClient<Database>(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    { request, response },
  );

  return { supabase, response };
};

export { Database };

export const createSupabaseAdmin = () => {
  return createClient<Database>(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
};
