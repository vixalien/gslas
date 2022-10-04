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
import { T, useFluent } from "~/lib/l10n";
import { OrBlankComponent } from "~/lib/util/string";

import { Contribution, useMethodMap } from "../data";

export const useContributionColumns: () => Column<Contribution>[] = () => {
  const methodMap = useMethodMap();
  const { _ } = useFluent();

  return [
    {
      header: _("time"),
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: _("contribution-method"),
      accessor: "method",
      format: (method) => methodMap.get(method) ?? "Unknown",
    },
    {
      header: _("amount"),
      accessor: "amount",
      format: (amount, row) =>
        prettyPrice(amount, {
          currency: row.currency.toUpperCase(),
          decimals: 0,
        }),
      numeral: true,
    },
    {
      header: _("details"),
      accessor: "reason",
      format: OrBlankComponent(),
    },
    {
      header: _("tx-number"),
      accessor: "tx",
      format: OrBlankComponent(),
    },
    {
      header: _("reviewed"),
      accessor: "reviewed",
      format: BooleanIndicator(),
    },
    {
      header: _("confirmed"),
      accessor: "confirmed",
      format: (e, row) => {
        if (!row.reviewed) return _("not-yet-reviewed");
        return BooleanIndicator()(e);
      },
    },
    {
      header: _("error-message"),
      accessor: "message",
      columnClassName: "red",
      format: OrBlankComponent(),
    },
  ];
};

export const ContributionPage = (
  { contribution }: { contribution: Contribution },
) => {
  const disabled = contribution.confirmed === true;
  const contributionColumns = useContributionColumns();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="view-contribution">
        <h1>View Contribution</h1>
      </T>
      <Spacer />
      <Card
        actions={
          <Stack direction="row" gap={8}>
            <T id="edit">
              <Button
                to={`/member/contributions/${contribution.id}/edit`}
                prefix={<Icons.Edit />}
                disabled={disabled}
              >
                Edit
              </Button>
            </T>
            <T id="delete">
              <Button
                to={`/member/contributions/${contribution.id}/delete`}
                prefix={<Icons.Delete />}
                disabled={disabled}
                color="error"
                variant="inline"
              >
                Delete
              </Button>
            </T>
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
