import { SupabaseClient } from "@supabase/supabase-js";
import { prettyPercent, prettyPrice } from "written";

import Spacer from "~/components/atoms/spacer";
import Description from "~/components/molecules/description";
import { StatusCard, StatusCards } from "~/components/organisms/card";

import { useFluent } from "~/lib/l10n";
import { Database, Functions } from "~/lib/supabase";

export interface DashboardCardsData {
  loans_data?: Functions["get_all_loans"]["Returns"];
  contributions_data?: Functions["get_all_contributions"]["Returns"];
  average_contributions_data?: Functions["average_contributions"]["Returns"][0];
  month_contributions_data?:
    Functions["get_all_contributions_this_month"]["Returns"];
  month_loans_data?: Functions["get_all_loans_this_month"]["Returns"];
}

interface DashboardCardsProps extends DashboardCardsData {
  extra_loans?: StatusCard[];
  extra_contributions?: StatusCard[];
}

const blank_contribution = {
  state: "all",
  num_contributions_all: 0,
  total_amount_all: 0,
};

const blank_loan = {
  state: "all",
  num_loans_all: 0,
  total_amount_all: 0,
};

export const DashboardCards = (
  {
    loans_data,
    contributions_data,
    average_contributions_data,
    extra_loans,
    extra_contributions,
    month_contributions_data,
    month_loans_data,
  }: DashboardCardsProps,
) => {
  const { _ } = useFluent();

  const loans = loans_data?.filter((i) => i.state === "all")[0] || blank_loan;
  const approved_loans =
    loans_data?.filter((i) => i.state === "approved")[0]! || blank_loan;
  const paid_loans = loans_data?.filter((i) => i.state === "paid")[0]! ||
    blank_loan;
  const outstanding_loans =
    loans_data?.filter((i) => i.state === "outstanding")[0]! || blank_loan;

  const month_loans = month_loans_data?.filter((i) => i.state === "all")[0] ||
    blank_loan;
  const month_approved_loans =
    month_loans_data?.filter((i) => i.state === "approved")[0]! ||
    blank_loan;

  const contributions =
    contributions_data?.filter((i) => i.state === "all")[0] ||
    blank_contribution;
  const approved_contributions =
    contributions_data?.filter((i) => i.state === "approved")[0]! ||
    blank_contribution;

  const month_contributions =
    month_contributions_data?.filter((i) => i.state === "all")[0] ||
    blank_contribution;
  const month_approved_contributions =
    month_contributions_data?.filter((i) => i.state === "approved")[0]! ||
    blank_contribution;

  const p = (data: number) => {
    return prettyPrice(data, { currency: "RWF ", decimals: 2 });
  };

  return (
    <>
      {loans
        ? (
          <>
            <Spacer />
            <Description title={_("loans")}>
              {/* <p>Information about contributions</p> */}
              <Spacer block={0.25} />
            </Description>
            <Spacer />
            <StatusCards
              keyProp="subtitle"
              cards={[
                {
                  title: loans.num_loans_all.toString(),
                  subtitle: _("loan-state", { state: "requested" }),
                  content: <h4>{p(loans.total_amount_all)}</h4>,
                },
                {
                  title: approved_loans.num_loans_all.toString(),
                  subtitle: _("loan-state", { state: "approved" }),
                  content: <h4>{p(approved_loans.total_amount_all)}</h4>,
                  actions: (
                    <i>
                      {prettyPercent(
                        approved_loans.num_loans_all,
                        loans.num_loans_all,
                        0,
                      )}
                    </i>
                  ),
                },
                {
                  title: paid_loans.num_loans_all.toString(),
                  subtitle: _("loan-state", { state: "paid" }),
                  content: <h4>{p(paid_loans.total_amount_all)}</h4>,
                  actions: (
                    <i>
                      {prettyPercent(
                        paid_loans.num_loans_all,
                        approved_loans.num_loans_all,
                        0,
                      )}
                    </i>
                  ),
                },
                {
                  title: outstanding_loans.num_loans_all.toString(),
                  subtitle: _("loan-state", { state: "outstanding" }),
                  content: <h4>{p(outstanding_loans.total_amount_all)}</h4>,
                },
                ...(extra_loans || []),
              ]}
            />
            <Spacer />
            <StatusCards
              keyProp="subtitle"
              cards={[
                {
                  title: month_loans.num_loans_all.toString(),
                  subtitle: _("loan-state", { state: "monthly-total" }),
                  content: <h4>{p(month_loans.total_amount_all)}</h4>,
                },
                {
                  title: month_approved_loans.num_loans_all
                    .toString(),
                  subtitle: _("loan-state", {
                    state: "monthly-approved",
                  }),
                  content: <h4>{p(month_approved_loans.total_amount_all)}</h4>,
                  actions: (
                    <i>
                      {prettyPercent(
                        month_approved_loans.num_loans_all,
                        month_loans.num_loans_all,
                        0,
                      )}
                    </i>
                  ),
                },
              ]}
            />
          </>
        )
        : null}
      {contributions
        ? (
          <>
            <Spacer />
            <Description title={_("contributions")}>
              {/* <p>Information about contributions</p> */}
              <Spacer block={0.25} />
            </Description>
            <Spacer />
            <StatusCards
              keyProp="subtitle"
              cards={[
                {
                  title: contributions.num_contributions_all.toString(),
                  subtitle: _("contribution-state", { state: "total" }),
                  content: <h4>{p(contributions.total_amount_all)}</h4>,
                },
                {
                  title: approved_contributions.num_contributions_all
                    .toString(),
                  subtitle: _("contribution-state", { state: "approved" }),
                  content: <h4>{p(approved_contributions.total_amount_all)}
                  </h4>,
                  actions: (
                    <i>
                      {prettyPercent(
                        approved_contributions.num_contributions_all,
                        contributions.num_contributions_all,
                        0,
                      )}
                    </i>
                  ),
                },
                ...(extra_contributions || []),
              ]}
            />
            <Spacer />
            <StatusCards
              keyProp="subtitle"
              cards={[
                {
                  title: month_contributions.num_contributions_all.toString(),
                  subtitle: _("contribution-state", { state: "monthly-total" }),
                  content: <h4>{p(month_contributions.total_amount_all)}</h4>,
                },
                {
                  title: month_approved_contributions.num_contributions_all
                    .toString(),
                  subtitle: _("contribution-state", {
                    state: "monthly-approved",
                  }),
                  content: (
                    <h4>{p(month_approved_contributions.total_amount_all)}</h4>
                  ),
                  actions: (
                    <i>
                      {prettyPercent(
                        month_approved_contributions.num_contributions_all,
                        month_contributions.num_contributions_all,
                        0,
                      )}
                    </i>
                  ),
                },
                ...(average_contributions_data
                  ? [{
                    title: average_contributions_data.avg_number.toString(),
                    subtitle: _("contribution-state", { state: "monthly" }),
                    content: (
                      <h4>
                        {p(
                          average_contributions_data
                            .avg_contributions_per_month,
                        )}
                      </h4>
                    ),
                  }]
                  : []),
              ]}
            />
          </>
        )
        : null}
    </>
  );
};

export const getDashboardData = async (
  supabase: SupabaseClient<Database>,
  uid?: string,
  group_id?: number,
) => {
  const { data: loans_data, error: loans_error } = await supabase
    .rpc("get_all_loans", {
      uid,
      group_id,
    });

  const { data: contributions_data, error: contributions_error } =
    await supabase
      .rpc("get_all_contributions", {
        uid,
        group_id,
      });

  const {
    data: average_contributions_data,
    error: average_contributions_error,
  } = await supabase
    .rpc("average_contributions", {
      uid,
      gid: group_id,
    });

  const { data: month_loans_data, error: month_loans_error } = await supabase
    .rpc("get_all_loans_this_month", {
      uid,
      group_id,
    });

  const { data: month_contributions_data, error: month_contributions_error } =
    await supabase
      .rpc("get_all_contributions_this_month", {
        uid,
        group_id,
      });

  if (
    loans_error || contributions_error || average_contributions_error ||
    month_contributions_error || month_loans_error
  ) {
    throw loans_error || contributions_error || average_contributions_error ||
      month_contributions_error || month_loans_error;
  }

  return {
    contributions_data: contributions_data ?? [],
    loans_data: loans_data ?? [],
    average_contributions_data: (average_contributions_data ?? [])
      ?.[0],
    month_contributions_data: month_contributions_data ?? [],
    month_loans_data: month_loans_data ?? [],
  } as DashboardCardsData;
};
