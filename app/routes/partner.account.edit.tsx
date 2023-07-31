import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { z } from "zod";
import Spacer from "~/components/atoms/spacer";
import { EditPartner, Partner } from "~/components/templates/partner";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import { T, useFluent } from "~/lib/l10n";
import { createSupabaseAdmin, supabaseClient } from "~/lib/supabase";
import { getAuthenticatedPartner } from "~/lib/supabase/partnerAuth";

const Account = () => {
  const loaderData = useParsedLoaderData<Partner>();
  const actionData = useParsedActionData<Partner>();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="edit-account">
        <h1>Edit Account</h1>
      </T>
      <Spacer />
      <EditPartner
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
});

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const partner = await getAuthenticatedPartner(request, supabase);

  return { values: partner };
};

export const action: ActionFunction = async ({ request, params }) => {
  const supabaseAdmin = createSupabaseAdmin();
  const { supabase } = supabaseClient(request);
  const account = await getAuthenticatedPartner(request, supabase);

  const values = await getFormObject(request);

  try {
    const partner = accountSchema.parse(values);

    const { error } = await supabase
      .from("partner")
      .update(partner)
      .match({ id: account.id });

    if (error) throw error;

    if (partner.email !== account.email) {
      const { error } = await supabaseAdmin
        .auth.admin.updateUserById(account.id, {
          email: partner.email,
        });

      if (error) throw error;
    }

    return redirect(`/partner/account`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Partner>(errors),
      values,
    });
  }
};

export default Account;
