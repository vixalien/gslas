import { prettyPrice } from "written";

import BooleanIndicator from "~/components/atoms/boolean-indicator";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Card from "~/components/organisms/card";
import { Column } from "~/components/organisms/table";

import { prettyDateTime } from "~/lib/date";
import { OrBlank } from "~/lib/util/string";

import { Contribution, methodMap } from "../data";

export const contributionColumns: Column<Contribution>[] = [
  {
    header: "Time",
    accessor: "created_at",
    format: (date) => prettyDateTime(new Date(date)),
  },
  {
    header: "Contribution method",
    accessor: "method",
    format: (method) => methodMap.get(method) ?? "Unknown",
  },
  {
    header: "Amount",
    accessor: "amount",
    format: (amount, row) =>
      prettyPrice(amount, {
        currency: row.currency.toUpperCase(),
        decimals: 0,
      }),
    numeral: true,
  },
  {
    header: "Details",
    accessor: "reason",
    format: OrBlank(),
  },
  {
    header: "Transaction number",
    accessor: "tx",
    format: OrBlank(),
  },
  {
    header: "Reviewed",
    accessor: "reviewed",
    format: BooleanIndicator(),
  },
  {
    header: "Confirmed",
    accessor: "confirmed",
    format: (e, row) => {
      if (!row.reviewed) return "Not yet reviewed";
      return BooleanIndicator()(e);
    },
  },
  {
    header: "Error message",
    accessor: "message",
    columnClassName: "red",
    format: OrBlank(),
  },
];

export const ContributionPage = (
  { contribution }: { contribution: Contribution },
) => {
  const disabled = contribution.confirmed === true;

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>View Contribution</h1>
      <Spacer />
      <Card
        actions={
          <Stack direction="row" gap={8}>
            <Button
              to={`/member/contributions/${contribution.id}/edit`}
              prefix={<Icons.Edit />}
              disabled={disabled}
            >
              Edit
            </Button>
            <Button
              to={`/member/contributions/${contribution.id}/delete`}
              prefix={<Icons.Delete />}
              disabled={disabled}
              color="error"
              variant="inline"
            >
              Delete
            </Button>
          </Stack>
        }
      >
        <Keyset
          row={contribution}
          columns={contributionColumns}
        />
      </Card>
      <style>{`.red {color: var(--error-color);}`}</style>
    </div>
  );
};
