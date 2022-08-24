import { LoaderFunction, redirect } from "@remix-run/node";
import { supabase } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ params }) => {
  const id = params.groupId;
  if (!id) {
    throw new Response("Not Found", {
      status: 404,
    });
  }

  const { error } = await supabase
    .from("group")
    .delete()
    .match({ id });

  if (error) throw error;

  return redirect(`/admin/groups`);
};
