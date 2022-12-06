import classNames from "classnames";
import dayjs from "dayjs";
import { prettyPrice } from "written";
import { Column } from "~/components/organisms/table";
import { getMonthName } from "~/lib/date";
import { l10nHelper, useFluent } from "~/lib/l10n";
import { BalancedDeposits, GroupedDeposit } from "../data";

export const useGroupedDepositsColumns = (): Column<GroupedDeposit>[] => {
  const { _ } = useFluent();

  return [
    {
      header: _("month"),
      accessor: "created_month",
      format: (date) => getMonthName(new Date(date)),
    },
    {
      header: _("total-amount", {
        currency: "RWF",
      }),
      numeral: true,
      accessor: "total_amount",
      format: (e) => prettyPrice(e, { decimals: 0, currency: "" }),
    },
  ];
};

export const useBalancedDepositsColumns = (): Column<BalancedDeposits>[] => {
  const { _ } = useFluent();

  return [
    {
      header: _("year"),
      accessor: "year",
    },
    {
      header: _("month"),
      accessor: "month",
      format: (e) =>
        getMonthName(
          dayjs().set("month", e).toDate(),
          l10nHelper.currentLocales[0],
        ),
    },
    {
      header: _("number-of-deposits"),
      accessor: "number",
      numeral: true,
    },
    {
      header: _("total-deposited-amount"),
      accessor: "total",
      numeral: true,
    },
    // {
    //   header: _("fined-amount"),
    //   accessor: "fine",
    //   numeral: true,
    // },
  ];
};
