import { ReactNode } from "react";
import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";
import Form from "~/components/organisms/form";

import { ParsedData } from "~/lib/data";
import { useFluent } from "~/lib/l10n";

import { Supervisor } from "../data";

interface ChangePasswordProps {
  data?: ParsedData<Supervisor>;
}

export const ChangePassword = ({ data }: ChangePasswordProps) => {
  const { _ } = useFluent();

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
              type: "password",
              name: "password",
              label: _("enter-new-password"),
              autoComplete: "new-password",
              required: true,
              minLength: 8,
              maxLength: 100,
            },
            {
              component: "input",
              type: "password",
              name: "password_confirmation",
              label: _("confirm-password"),
              autoComplete: "new-password",
              required: true,
              minLength: 8,
              maxLength: 100,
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
              children: _("update-password") as ReactNode,
              submitting: _("submitting-update-password"),
            },
          ]}
        />
      </Card>
    </>
  );
};
