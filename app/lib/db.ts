import { Database, supabase, SupabaseClient } from "./supabase";
import { PostgrestFilterBuilder } from "@supabase/postgrest-js";
import { GetResult } from "@supabase/postgrest-js/dist/module/select-query-parser";
import {
  GenericTable,
  GenericView,
} from "@supabase/postgrest-js/dist/module/types";

type Schema = Database["public"];

export const count = async <
  Relation extends GenericTable | GenericView,
  Query extends string,
  Result extends GetResult<Schema, GenericTable, Query>,
  Builder extends PostgrestFilterBuilder<Schema, Relation["Row"], Result>,
>(
  supabase: SupabaseClient,
  table: Query,
  addQueries?: (query: Builder) => any,
  select = "*",
) => {
  let query = supabase
    .from(table)
    .select(select, { count: "estimated" });

  if (addQueries) query = addQueries(query as any);

  const { data, error } = await query;
  if (error) throw error;
  return data.length;
};
