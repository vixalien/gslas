import { prettyPrice } from "written";
import BooleanIndicator from "~/components/atoms/boolean-indicator";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { StatusCards } from "~/components/organisms/card";
import Table from "~/components/organisms/table";

const Contributions = () => {
  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <h1>Contributions</h1>
        <Spacer y={0.5} />
        <Button
          to="/member/contributions/new"
          prefix={<Icons.PlusInline />}
          size="small"
        >
          Contribute
        </Button>
        <Spacer x={0.25} />
      </Stack>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: "120,000 RWF",
            subtitle: "Account balance",
          },
          {
            title: "12,000 RWF",
            subtitle: "Contributions this month",
          },
        ]}
      />
      <Spacer />
      <h2>Contributions history</h2>
      <Table
        columns={[
          {
            header: "Month",
            key: "month",
            numeral: true,
            getValue: (row) => new Date(row.created_at).getMonth() + 1,
          },
          {
            header: "Date",
            key: "date",
            getValue: (row) => new Date(row.created_at).getDate(),
            numeral: true,
          },
          {
            header: "Amount (RWF)",
            numeral: true,
            accessor: "amount",
            format: (e) => prettyPrice(e, { decimals: 0, currency: "" }),
          },
          {
            header: "Confirmed",
            accessor: "confirmed",
            format: BooleanIndicator(),
          },
        ]}
        rows={[
          {
            created_at: "08/12/2022",
            confirmed: false,
            amount: 30000,
          },
          {
            created_at: "08/11/2022",
            confirmed: true,
            amount: 31000,
          },
          {
            created_at: "08/10/2022",
            confirmed: true,
            amount: 12500,
          },
          {
            created_at: "07/09/2022",
            confirmed: true,
            amount: 15400,
          },
        ]}
      >
      </Table>
    </Stack>
  );
};

export default Contributions;
