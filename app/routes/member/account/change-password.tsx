import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { z } from "zod";
import Spacer from "~/components/atoms/spacer";
import {
  ChangePassword,
  Member,
  MemberWithGroup,
} from "~/components/templates/member";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { isAuthenticated, supabase } from "~/lib/supabase";

const Account = () => {
  const data = useParsedActionData<MemberWithGroup>();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Change Password</h1>
      <Spacer />
      <ChangePassword data={data} />
    </div>
  );
};

export const loader: LoaderFunction = async ({ request }) => {
  const member = await isAuthenticated(request);
  if (!member) return redirect("/session/login");

  return { values: member };
};

const passwordSchema = z.object({
  password: z.string().min(8).max(100),
  password_confirmation: z.string().min(8).max(100),
}).refine((data) => data.password === data.password_confirmation, {
  message: "doesn't match password",
  path: ["password_confirmation"],
});

export const action: ActionFunction = async ({ request, params }) => {
  const account = await isAuthenticated(request, true);
  if (!account) return redirect("/session/login");

  const values = await getFormObject(request);

  try {
    const member = passwordSchema.parse(values);

    const { error } = await supabase
      .auth.update({
        password: member.password,
      });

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
