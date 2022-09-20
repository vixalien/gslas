import { z } from "zod";
import { Tables } from "~/lib/supabase";

export type Contribution = Tables["contribution"]["Row"];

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
