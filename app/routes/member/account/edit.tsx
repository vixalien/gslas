import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { z } from "zod";
import Spacer from "~/components/atoms/spacer";
import {
  EditMember,
  Member,
  MemberWithGroup,
} from "~/components/templates/member";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const Account = () => {
  const loaderData = useParsedLoaderData<MemberWithGroup>();
  const actionData = useParsedActionData<MemberWithGroup>();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="edit-account">
        <h1>Edit Account</h1>
      </T>
      <Spacer />
      <EditMember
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
  const { supabase } = supabaseClient(request);
  const member = await getAuthenticatedUser(request, supabase);

  return { values: member };
};

export const action: ActionFunction = async ({ request }) => {
  const { supabase, response } = supabaseClient(request);
  const account = await getAuthenticatedUser(request, supabase);

  const values = await getFormObject(request);

  try {
    const member = accountSchema.parse(values);
    const { error } = await supabase
      .from("member")
      .update(member)
      .match({ id: account.id });

    if (error) throw error;

    if (member.email !== account.email) {
      const { error } = await supabase
        .auth.admin.updateUserById(account.id, {
          email: member.email,
        });

      if (error) throw error;
    }

    return redirect(`/member/account`, {
      headers: response.headers,
    });
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Member>(errors),
      values,
    });
  }
};

export default Account;
