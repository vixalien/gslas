import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { z } from "zod";
import Spacer from "~/components/atoms/spacer";
import Button from "~/components/molecules/button";
import Card from "~/components/organisms/card";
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
import { isAuthenticated, supabase } from "~/lib/supabase";

const Account = () => {
  const loaderData = useParsedLoaderData<MemberWithGroup>();
  const actionData = useParsedActionData<MemberWithGroup>();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Edit Account</h1>
      <Spacer />
      <EditMember
        data={actionData.hasValues ? actionData : loaderData}
        editing={true}
        profile={true}
        button="Update Account"
        submitting="Updating Account..."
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
  const member = await isAuthenticated(request, true);
  if (!member) return redirect("/session/login");

  return { values: member };
};

export const action: ActionFunction = async ({ request, params }) => {
  const account = await isAuthenticated(request, true);
  if (!account) return redirect("/session/login");

  const values = await getFormObject(request);

  try {
    const member = accountSchema.parse(values);
    const { error } = await supabase
      .from<Member>("member")
      .update(member)
      .match({ id: account.id });

    if (error) throw error;

    return redirect(`/member/account`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Member>(errors),
      values,
    });
  }
};

export default Account;
