import { z } from "zod";
import { Column } from "~/components/organisms/table";
import { useFluent } from "~/lib/l10n";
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

export const useMethodMap = () => {
  const { _ } = useFluent();

  return new Map([
    ["bank", _("contrib-bank")],
    ["cash", _("contrib-cash")],
    ["momo", _("contrib-momo")],
    ["other", _("contrib-other")],
  ]);
};
