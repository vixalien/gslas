import { supabase } from "./supabase";

export const count = async <T extends any = any>(
  table: string,
  addQueries?: (query: any) => any,
  select = "*",
) => {
  let query = supabase
    .from<T>(table)
    .select(select, { count: "estimated" });

  if (addQueries) query = addQueries(query as any);

  const { data, error } = await query;
  if (error) throw error;
  return data.length;
};
