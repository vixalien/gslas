import Form, { FormSchemaItem } from "~/components/organisms/form";
import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";

import { ParsedData } from "~/lib/data";
import { Loan } from "../data";
import { useFluent, useLocale } from "~/lib/l10n";
import { ReactNode, useMemo, useState } from "react";
import Description from "~/components/molecules/description";
import Stack from "~/components/atoms/stack";
import dayjs from "dayjs";

export const EditLoan = (
  {
    data,
    button,
    submitting,
    editing,
  }: {
    data: ParsedData<Loan>;
    button?: string;
    submitting?: string;
    editing?: boolean;
  },
) => {
  const { _ } = useFluent();

  const locale = useLocale();

  const rate = 15;

  const [amount, setAmount] = useState(data.values?.amount || 0);
  const [monthlyAmount, setMonthlyAmount] = useState(data.values?.amount || 0);
  const [monthly, setMonthly] = useState(!!data.values.monthly);

  const minDate = useMemo(() => {
    if (monthly && monthlyAmount) {
      return dayjs()
        .add(Math.floor((amount || 0) / (monthlyAmount || 0)), "month")
        .toDate();
    } else {
      return dayjs()
        .toDate();
    }
  }, [monthly, monthlyAmount]);

  return (
    <>
      {data?.hasErrors
        ? (
          <>
            {console.log("invalid data", data.errors)}
            <Note type="error">
              {data.errorType === "validation"
                ? "The data you provided is invalid. Please double check and try again."
                : `An unexpected error occured: ${
                  (data.errors as any)?.message?.toString()
                } (Code: ${(data.errors as any)?.code})`}
            </Note>
            <Spacer block={0.5} />
          </>
        )
        : null}
      <Card>
        <Form
          method="post"
          data={data}
          schema={[
            {
              component: "input",
              name: "name",
              label: _("name-of-loan"),
              required: true,
            },
            {
              component: "input",
              name: "amount",
              label: _("amount"),
              type: "number",
              value: amount ?? undefined,
              onChange: (e) => setAmount(parseFloat(e.target.value)),
              required: true,
            },
            {
              component: "textarea",
              label: _("details"),
              name: "reason",
              rows: 5,
              placeholder: _("if-applicable"),
            },
            {
              component: "toggle",
              label: _("pay-monthly"),
              name: "monthly",
              checked: monthly,
              onChange: () => setMonthly(!monthly),
            },
            ...(monthly
              ? [{
                component: "input",
                name: "monthly_amount",
                label: _("amount-paid-monthly"),
                type: "number",
                required: true,
                min: 1,
                value: monthlyAmount ?? undefined,
                onChange: (e) => setMonthlyAmount(parseFloat(e.target.value)),
              } as FormSchemaItem]
              : []),
            {
              component: "children",
              name: "loan-details",
              children: (
                <Stack column gap={0}>
                  {
                    /* <Description title={_("max-loan-amount")}>
                    RWF 50,000
                  </Description>
                  <Description title={_("interest-rate")}>
                    10%
                  </Description> */
                  }
                  {monthly
                    ? (
                      <Description title={_("months-to-repay")}>
                        {Math.ceil((amount || 0) / (monthlyAmount || 1))
                          .toLocaleString()}
                      </Description>
                    )
                    : null}
                </Stack>
              ),
            },
            {
              component: "input",
              name: "deadline",
              label: _("repayment-date"),
              required: true,
              type: "date",
              min: minDate.toISOString().split("T")[0],
              info: (
                <span
                  dangerouslySetInnerHTML={{
                    __html: _("loan-min-repayment", {
                      date: `<b>${minDate.toLocaleDateString(locale)}</b>`,
                    }),
                  }}
                />
              ),
            },
            {
              component: "spacer",
              name: "button-spacer",
              block: 0.5,
            },
            {
              component: "button",
              type: "submit",
              name: "submit",
              children: button || _("request-loan", {
                format: "action",
              }) as ReactNode,
              submitting: submitting || _("submitting-loan"),
            },
          ]}
        />
      </Card>
    </>
  );
};
