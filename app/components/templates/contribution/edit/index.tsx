import Form from "~/components/organisms/form";
import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";

import { ParsedData } from "~/lib/data";
import { Contribution } from "../data";

export const EditContribution = (
  {
    data,
    button = "Contribute",
    submitting = "Creating Contribution...",
    editing,
  }: {
    data: ParsedData<Contribution>;
    button?: string;
    submitting?: string;
    editing?: boolean;
  },
) => {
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
                  label: "Amount",
                  type: "number",
                  required: true,
                },
                {
                  component: "select",
                  name: "currency",
                  label: "Currency",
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
              label: "Contribution method",
              options: [{
                text: "Mobile money",
                value: "momo",
              }, {
                text: "Bank transfer",
                value: "bank",
              }, {
                text: "Cash",
                value: "cash",
              }, {
                text: "Other (Specify in details)",
                value: "other",
              }],
              name: "method",
              required: true,
            },
            {
              component: "input",
              label: "Transaction number (If applicable)",
              name: "tx",
            },
            {
              component: "textarea",
              label: "Details (If applicable)",
              name: "reason",
              rows: 5,
              placeholder: "Details are optional",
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
              children: button,
              submitting: submitting,
            },
          ]}
        />
      </Card>
    </>
  );
};
