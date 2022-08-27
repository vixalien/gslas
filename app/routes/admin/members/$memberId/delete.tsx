import { LoaderFunction, redirect } from "@remix-run/node";
import { supabase } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ params }) => {
  const id = params.memberId;
  if (!id) {
    throw new Response("Not Found", {
      status: 404,
    });
  }

  const { error } = await supabase
    .from("member")
    .update({ terminated: true })
    .match({ id });

  if (error) throw error;

  return redirect(`/admin/members`);
};
