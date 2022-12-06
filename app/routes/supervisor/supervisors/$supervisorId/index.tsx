import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import type { Supervisor } from "~/components/templates/supervisor";
import { SupervisorPage, supervisorSelect } from "~/components/templates/supervisor";

import { supabaseClient } from "~/lib/supabase";

const SupervisorView = () => {
  const data = useLoaderData<LoaderData>();

  return <SupervisorPage supervisor={data.supervisor} />;
};

export default SupervisorView;

interface LoaderData {
  supervisor: Supervisor;
}

export const loader: LoaderFunction = async ({ request, params }) => {
  const id = params.supervisorId;
  const { supabase } = await supabaseClient(request);

  const { data, error } = await supabase
    .from("supervisor")
    .select(supervisorSelect)
    .eq("id", id);

  if (error) throw error;
  const supervisor = data[0];
  if (!supervisor) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return { supervisor } as LoaderData;
};
