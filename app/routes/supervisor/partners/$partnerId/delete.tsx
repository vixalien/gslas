import type { LoaderFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { supabaseClient } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ params, request }) => {
  const { supabase } = await supabaseClient(request);
  const reactivate = new URL(request.url).searchParams.has("reactivate");

  const id = params.supervisorId;
  if (!id) {
    throw new Response("Not Found", {
      status: 404,
    });
  }

  const { error } = await supabase
    .from("supervisor")
    .update({ terminated: !reactivate })
    .match({ id });

  if (error) throw error;

  return redirect(`/supervisor/supervisors`);
};
