import { ActionFunction, json, redirect } from "@remix-run/node";
import { z } from "zod";
import Spacer from "~/components/atoms/spacer";
import { ChangePassword, Supervisor } from "~/components/templates/supervisor";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { T } from "~/lib/l10n";
import { createSupabaseAdmin } from "~/lib/supabase";

const Account = () => {
  const data = useParsedActionData<Supervisor>();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="change-password">
        <h1>Change Password</h1>
      </T>
      <Spacer />
      <ChangePassword data={data} />
    </div>
  );
};

const passwordSchema = z.object({
  password: z.string().min(8).max(100),
  password_confirmation: z.string().min(8).max(100),
}).refine((data) => data.password === data.password_confirmation, {
  message: "doesn't match password",
  path: ["password_confirmation"],
});

export const action: ActionFunction = async ({ request, params }) => {
  const supabaseAdmin = createSupabaseAdmin();

  if (!params.supervisorId) throw new Response("Not Found", { status: 404 });

  const id = params.supervisorId;
  const values = await getFormObject(request);

  try {
    const supervisor = passwordSchema.parse(values);

    const { error } = await supabaseAdmin
      .auth.admin.updateUserById(id, {
        password: supervisor.password,
      });

    if (error) throw error;

    return redirect(`/supervisor/supervisors/${params.supervisorId}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Supervisor>(errors),
      values,
    });
  }
};

export default Account;
