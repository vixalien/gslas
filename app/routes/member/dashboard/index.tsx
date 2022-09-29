import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { prettyPrice } from "written";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Description from "~/components/molecules/description";
import { StatusCards } from "~/components/organisms/card";
import {
  Contribution,
  ContributionDashCards,
  GroupedContribution,
} from "~/components/templates/contribution";
import { GroupedLoan, Loan, LoanDashCards } from "~/components/templates/loan";
import { getAuthenticatedUser, supabase } from "~/lib/supabase";

const MemberDashboard = () => {
  const { contributions, loans } = useLoaderData<LoaderData>();

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        column
        wrap
      >
        <h1>Dashboard</h1>
        <Spacer x={0.5} />
      </Stack>
      <Description title="Contributions">
        <p>Data about your contributions</p>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <Button
            to="/member/contributions"
            size="small"
            prefix={<Icons.Show />}
          >
            View Contributions
          </Button>
          <Button
            to="/member/contributions/new"
            prefix={<Icons.PlusInline />}
            variant="inline"
            size="small"
          >
            Contribute
          </Button>
          <Button
            to="/member/contributions/history"
            prefix={<Icons.Calendar />}
            variant="inline"
            size="small"
          >
            History
          </Button>
        </Stack>
      </Description>
      <ContributionDashCards {...contributions} />
      <Spacer />
      <Description title="Loans">
        <p>Data about your loans</p>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <Button
            to="/member/loans"
            size="small"
            prefix={<Icons.Show />}
          >
            View Loans
          </Button>
          <Button
            to="/member/loans/new"
            prefix={<Icons.PlusInline />}
            variant="inline"
            size="small"
          >
            Request
          </Button>
          <Button
            to="/member/loans/history"
            prefix={<Icons.Calendar />}
            variant="inline"
            size="small"
          >
            History
          </Button>
        </Stack>
      </Description>
      <LoanDashCards {...loans} />
      <Spacer />
    </Stack>
  );
};

export default MemberDashboard;

export const loader: LoaderFunction = async ({ request }) => {
  const user = await getAuthenticatedUser(request);

  const { data: contribution_data, error: contribution_error } = await supabase
    .from<Contribution>("contribution")
    .select("*")
    .eq("deleted", false)
    .eq("initiator_id", user.id)
    .or("reviewed.eq.false,confirmed.eq.false");

  const { data: grouped_contributions, error: contribution_rpc_error } =
    await supabase
      .rpc("contributions_by_month", {
        date: new Date().toISOString(),
        iid: user.id,
      });

  const { data: loan_data, error: loan_error } = await supabase
    .from<Loan>("loan")
    .select("*")
    .eq("deleted", false)
    .eq("initiator_id", user.id)
    .or("reviewed.eq.false,confirmed.eq.false");

  const { data: grouped_loans, error: loan_rpc_error } = await supabase
    .rpc("loans_by_month", {
      date: new Date().toISOString(),
      iid: user.id,
    });

  if (
    contribution_error || contribution_rpc_error || loan_error || loan_rpc_error
  ) {
    throw contribution_error || contribution_rpc_error || loan_error ||
      loan_rpc_error;
  }

  return {
    contributions: {
      pending: contribution_data?.filter((c) => !c.reviewed),
      declined: contribution_data?.filter((c) =>
        c.confirmed === false && c.reviewed === true
      ),
      grouped_contributions,
    },
    loans: {
      pending: loan_data?.filter((c) => !c.reviewed),
      declined: loan_data?.filter((c) =>
        c.confirmed === false && c.reviewed === true
      ),
      grouped_loans,
    },
  };
};

interface LoaderData {
  contributions: {
    pending: Contribution[];
    declined: Contribution[];
    grouped_contributions: GroupedContribution[];
  };
  loans: {
    pending: Loan[];
    declined: Loan[];
    grouped_loans: GroupedLoan[];
  };
}
