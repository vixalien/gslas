import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { Supervisor, SupervisorPage } from "~/components/templates/supervisor";
import { supabaseClient } from "~/lib/supabase";
import { getAuthenticatedSupervisor } from "~/lib/supabase/supervisorAuth";

const Account = () => {
  const { supervisor } = useLoaderData<LoaderData>();

  return (
    <SupervisorPage
      supervisor={supervisor}
      showLinks={false}
      profile={true}
    />
  );
};

interface LoaderData {
  supervisor: Supervisor;
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const supervisor = await getAuthenticatedSupervisor(request, supabase);

  return { supervisor } as LoaderData;
};

export default Account;
