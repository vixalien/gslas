import type { ActionFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";

import Spacer from "~/components/atoms/spacer";
import Description from "~/components/molecules/description";
import Card from "~/components/organisms/card";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";

import { signUp } from "~/lib/supabase/supervisorAuth";

import type { Supervisor } from "~/components/templates/supervisor";
import { EditSupervisor } from "~/components/templates/supervisor";
import { T, useFluent } from "~/lib/l10n";
import { supabaseClient } from "~/lib/supabase";

export default function Signup() {
  const actionData = useParsedActionData<Supervisor>();

  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Supervisor Signup</h1>
      <Spacer />
      <Card>
        <T id="provide-credentials-texts">
          <Description title={_("provide-credentials")}>
            Enter the required details to create an account. After you create
            your account, a supervisor will have to approve the account before
            you can log in. You'll get a notification when your account is
            approved.
          </Description>
        </T>
      </Card>
      <Spacer />
      <EditSupervisor
        data={actionData}
        editing={false}
        password={true}
        button={_("signup-action")}
        submitting={_("submitting-signup")}
      />
    </div>
  );
}

export const action: ActionFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const values = await getFormObject(request);

  try {
    await signUp(supabase, values as Record<string, string>);

    return redirect(`/supervisor-auth/login`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Supervisor>(errors),
      values: {
        ...values,
      },
    });
  }
};
