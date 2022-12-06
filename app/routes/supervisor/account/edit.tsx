import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { z } from "zod";
import Spacer from "~/components/atoms/spacer";
import { EditSupervisor, Supervisor } from "~/components/templates/supervisor";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import { T, useFluent } from "~/lib/l10n";
import { supabaseClient } from "~/lib/supabase";
import { getAuthenticatedSupervisor } from "~/lib/supabase/supervisorAuth";

const Account = () => {
  const loaderData = useParsedLoaderData<Supervisor>();
  const actionData = useParsedActionData<Supervisor>();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="edit-account">
        <h1>Edit Account</h1>
      </T>
      <Spacer />
      <EditSupervisor
        data={actionData.hasValues ? actionData : loaderData}
        editing={true}
        profile={true}
        button={_("update-account")}
        submitting={_("submitting-update-account")}
      />
    </div>
  );
};

const accountSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().min(1).email(),
  gender: z.enum(["male", "female", "other"]),
  idcard: z.string().length(16, "must be 16 digits").transform(Number),
});

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const supervisor = await getAuthenticatedSupervisor(request, supabase);

  return { values: supervisor };
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const account = await getAuthenticatedSupervisor(request, supabase);

  const values = await getFormObject(request);

  try {
    const supervisor = accountSchema.parse(values);

    const { error } = await supabase
      .from("supervisor")
      .update(supervisor)
      .match({ id: account.id });

    if (error) throw error;

    if (supervisor.email !== account.email) {
      const { error } = await supabase
        .auth.admin.updateUserById(account.id, {
          email: params.email,
        });

      if (error) throw error;
    }

    return redirect(`/supervisor/account`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Supervisor>(errors),
      values,
    });
  }
};

export default Account;
