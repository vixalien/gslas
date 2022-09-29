import { z } from "zod";
import { Tables } from "~/lib/supabase";

export interface GroupedLoan {
  created_month: string | null;
  total_amount: number | null;
  loans_number: number | null;
}

export const loanSchema = z.object({
  amount: z.preprocess(
    (e) => parseFloat(z.string().parse(e)),
    z.number().min(1),
  ),
  currency: z.enum(["rwf"]),
  reason: z.string().optional(),
});

export type Loan = Tables["loan"]["Row"];
