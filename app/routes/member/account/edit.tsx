import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { capitalize } from "written";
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
import {
  createSupabaseAdmin,
  getAuthenticatedUser,
  supabaseClient,
} from "~/lib/supabase";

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

const sql_date = z
  .preprocess(
    (val) => new Date(val as string).toISOString().split("T")[0],
    z.string(),
  )
  .default(new Date().toISOString().split("T")[0]);

const accountSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().min(1).email(),
  gender: z.enum(["male", "female", "other"]),
  joined: sql_date,
  country: z.string().trim().min(1).transform(capitalize),
  province: z.string().trim().min(1).transform(capitalize),
  district: z.string().trim().min(1).transform(capitalize),
  sector: z.string().trim().min(1).transform(capitalize),
  cell: z.string().trim().min(1).transform(capitalize),
  village: z.string().trim().min(1).transform(capitalize),
});

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const member = await getAuthenticatedUser(request, supabase);

  return { values: member };
};

export const action: ActionFunction = async ({ request }) => {
  const supabaseAdmin = createSupabaseAdmin();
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
      const { error } = await supabaseAdmin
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
