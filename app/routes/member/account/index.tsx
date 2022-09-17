import { LoaderFunction, redirect } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { MemberPage, MemberWithGroup } from "~/components/templates/member";
import { getAuthenticatedUser } from "~/lib/supabase";

const Account = () => {
  const { member } = useLoaderData<LoaderData>();

  return (
    <MemberPage
      member={member}
      showLinks={false}
      profile={true}
    />
  );
};

interface LoaderData {
  member: MemberWithGroup;
}

export const loader: LoaderFunction = async ({ request }) => {
  const member = await getAuthenticatedUser(request);
  if (!member) return redirect("/session/login");

  return { member } as LoaderData;
};

export default Account;
