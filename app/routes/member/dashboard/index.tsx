import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Description from "~/components/molecules/description";

import {
  Contribution,
  ContributionDashCards,
  GroupedContribution,
} from "~/components/templates/contribution";
import {
  GroupedLoan,
  LoanDashCards,
  LoanWithDeposits,
} from "~/components/templates/loan";
import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const MemberDashboard = () => {
  const { contributions, loans } = useLoaderData<LoaderData>();
  const { _ } = useFluent();

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        column
        wrap
      >
        <T id="dashboard">
          <h1>Dashboard</h1>
        </T>
        <Spacer x={0.5} />
      </Stack>
      <Description title={_("contributions", { capitalization: "uppercase" })}>
        <T id="contribution-data">
          <p>Data about your contributions</p>
        </T>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <T id="view-contributions" vars={{ format: "normal" }}>
            <Button
              to="/member/contributions"
              size="small"
              prefix={<Icons.Show />}
            >
              View Contributions
            </Button>
          </T>
          <T id="contribute" vars={{ format: "normal" }}>
            <Button
              to="/member/contributions/new"
              prefix={<Icons.PlusInline />}
              variant="inline"
              size="small"
            >
              Contribute
            </Button>
          </T>
          <T id="history">
            <Button
              to="/member/contributions/history"
              prefix={<Icons.Calendar />}
              variant="inline"
              size="small"
            >
              History
            </Button>
          </T>
        </Stack>
      </Description>
      <ContributionDashCards {...contributions} />
      <Spacer />
      <Description title="Loans">
        <T id="loan-data">
          <p>Data about your loans</p>
        </T>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <T id="view-loans" vars={{ format: "normal" }}>
            <Button
              to="/member/loans"
              size="small"
              prefix={<Icons.Show />}
            >
              View Loans
            </Button>
          </T>
          <T id="request-loan" vars={{ format: "normal" }}>
            <Button
              to="/member/loans/request"
              prefix={<Icons.PlusInline />}
              variant="inline"
              size="small"
            >
              Request
            </Button>
          </T>
          <T id="history">
            <Button
              to="/member/loans/history"
              prefix={<Icons.Calendar />}
              variant="inline"
              size="small"
            >
              History
            </Button>
          </T>
        </Stack>
      </Description>
      <LoanDashCards {...loans} />
      <Spacer />
    </Stack>
  );
};

export default MemberDashboard;

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const { data: contribution_data, error: contribution_error } = await supabase
    .from("contribution")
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
    .from("loan")
    .select("*,deposits:deposit (id,amount,created_at)")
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
      outstanding: loan_data?.filter((c) =>
        c.reviewed === true && c.confirmed === true
      ),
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
    pending: LoanWithDeposits[];
    declined: LoanWithDeposits[];
    outstanding: LoanWithDeposits[];
    grouped_loans: GroupedLoan[];
  };
}
