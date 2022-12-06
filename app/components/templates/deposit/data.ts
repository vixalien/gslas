import dayjs from "dayjs";
import { z } from "zod";
import { Tables } from "~/lib/supabase";
import { Loan, LoanWithDeposits } from "../loan";
import { Member } from "../member";

export const depositSchema = z.object({
  amount: z.preprocess(
    (e) => parseFloat(z.string().parse(e)),
    z.number().min(1),
  ),
  method: z.enum(["momo", "bank", "cash", "other"]),
  currency: z.enum(["rwf"]).default("rwf"),
  reason: z.string().optional(),
});

export type Deposit = Tables["deposit"]["Row"];

export interface GroupedDeposit {
  created_month: string | null;
  total_amount: number | null;
  deposits_number: number | null;
}

export interface BalancedDeposits {
  year: number;
  month: number;
  total: number;
  balance: number;
  number: number;
  fine: number;
  cumulative_balance: number;
}

export const toStartOfMonth = (date: Parameters<typeof dayjs>[0]) => {
  return dayjs(date)
    .set("date", 1)
    .set("hour", 0)
    .set("minute", 0)
    .set("second", 0)
    .set("millisecond", 0);
};

export const groupDeposits = (loan: LoanWithDeposits) => {
  let last_date = dayjs(loan.confirmed_at)
    .set("month", new Date().getMonth());

  if (last_date.isBefore(new Date())) {
    last_date = dayjs(last_date)
      .set("month", new Date().getMonth() + 1);
  }

  if (last_date.isAfter(loan.deadline)) {
    last_date = dayjs(loan.deadline);
  }

  const groups: BalancedDeposits[] = [];
  let cumulative_balance = 0;

  // const fine = 100;
  const fine = 0;

  for (
    let i = toStartOfMonth(loan.confirmed_at);
    i.isBefore(new Date());
    i = i.add(1, "month")
  ) {
    const year = i.year();
    const month = i.month();

    const deposits = loan.deposits.filter((d) =>
      dayjs(d.created_at).year() === year &&
      dayjs(d.created_at).month() === month
    );

    const total = deposits.reduce((acc, d) => acc + d.amount, 0);
    let balance = total;

    // calculate fines
    let month_fine = 0;
    if (
      i.isAfter(last_date.subtract(1, "month")) && total < loan.monthly_amount!
    ) {
      month_fine = fine;
    }

    // apply fines
    balance += month_fine;

    const number = deposits.length;

    // apply previous balance
    cumulative_balance += balance;

    groups.push({
      year,
      month,
      number,
      balance,
      cumulative_balance,
      total,
      fine: month_fine,
    });
  }

  return {
    groups,
    total_balance: cumulative_balance,
    last_date,
  };
};

export type DepositWithInitiatorAndLoan = Deposit & {
  initiator: Pick<Member, "id" | "names" | "terminated">;
  loan: Pick<Loan, "id" | "amount" | "deleted" | "name">;
};
