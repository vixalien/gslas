import Form from "~/components/organisms/form";
import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";

import { ParsedData } from "~/lib/data";
import { Contribution, useMethodMap } from "../data";
import { useFluent } from "~/lib/l10n";

export const EditContribution = (
  {
    data,
    button,
    submitting,
    editing,
  }: {
    data: ParsedData<Contribution>;
    button?: string;
    submitting?: string;
    editing?: boolean;
  },
) => {
  const { _ } = useFluent();
  const methodMap = useMethodMap();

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
              component: "schema",
              direction: "row",
              name: "amount-and-currency",
              schema: [
                {
                  component: "input",
                  name: "amount",
                  label: _("amount"),
                  type: "number",
                  required: true,
                },
                {
                  component: "select",
                  name: "currency",
                  label: _("currency"),
                  defaultValue: "rwf",
                  options: [{
                    text: "RWF",
                    value: "rwf",
                  }],
                  width: "min-content",
                  required: true,
                },
              ],
            },
            {
              component: "select",
              label: _("contribution-method"),
              options: Array.from(methodMap, ([key, value]) => ({
                text: value,
                value: key,
              })),
              name: "method",
              required: true,
            },
            {
              component: "input",
              label: _("tx-number"),
              name: "tx",
              placeholder: _("if-applicable"),
            },
            {
              component: "textarea",
              label: _("details"),
              name: "reason",
              rows: 5,
              placeholder: _("if-applicable"),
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
              children: button || _("contribute", { format: "action" }),
              submitting: submitting || _("submitting-contribution"),
            },
          ]}
        />
      </Card>
    </>
  );
};
