import { z } from "zod";
import { Column } from "~/components/organisms/table";
import { Tables } from "~/lib/supabase";

export type Contribution = Tables["contribution"]["Row"];

export interface GroupedContribution {
  created_month: string | null;
  total_amount: number | null;
  contributions_number: number | null;
}

export const contributionSchema = z.object({
  amount: z.preprocess(
    (e) => parseFloat(z.string().parse(e)),
    z.number().min(1),
  ),
  currency: z.enum(["rwf"]),
  method: z.enum(["momo", "bank", "cash", "other"]),
  tx: z.string().optional(),
  reason: z.string().optional(),
});

export const methodMap = new Map([
  ["bank", "Bank transfer"],
  ["cash", "Cash"],
  ["momo", "Mobile money"],
  ["other", "Other"],
]);
