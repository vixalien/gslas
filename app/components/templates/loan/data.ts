import { z } from "zod";
import { Tables } from "~/lib/supabase";
import { Member } from "../member";

export interface GroupedLoan {
  created_month: string | null;
  total_amount: number | null;
  loans_number: number | null;
}

export const boolean = (message?: string) => {
  const base = z.preprocess((val) => val === "" || !!val, z.boolean()).default(
    false,
  );
  if (message) {
    return base.refine((val) => {
      return val === true;
    });
  }
  return base;
};

export const loanSchema = z.object({
  name: z.string().min(1),
  deadline: z.string().transform((date) =>
    new Date(date).toISOString().split("T")[0]
  ),
  amount: z.preprocess(
    (e) => parseFloat(z.string().parse(e)),
    z.number().min(1),
  ),
  currency: z.enum(["rwf"]).default("rwf"),
  reason: z.string().optional(),
  monthly: boolean(),
  // this is an optional number
  monthly_amount: z.preprocess(
    (e) => {
      const val = z.string().optional().parse(e);
      return val ? parseFloat(val) : null;
    },
    z.number().optional(),
  ).optional(),
});

export type Loan = Tables["loan"]["Row"];

export type LoanWithDeposits = Tables["loan"]["Row"] & {
  deposits: Pick<Tables["deposit"]["Row"], "id" | "amount" | "created_at">[];
};

export type LoanWithInitiatorAndDeposits = LoanWithDeposits & {
  initiator: Pick<Member, "id" | "names" | "terminated">;
};
