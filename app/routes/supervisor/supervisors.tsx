import { Outlet } from "@remix-run/react";
import { ActionFunction, LoaderFunction } from "react-router-dom";
import { supabaseClient } from "~/lib/supabase";
import { getAuthenticatedSupervisor } from "~/lib/supabase/supervisorAuth";

const Supervisors = () => {
  return <Outlet />;
};

export default Supervisors;

const logCheck = async ({ request }: { request: Request }) => {
  const { supabase } = await supabaseClient(request);
  // TODO: Check if user is admin
  const supervisor = await getAuthenticatedSupervisor(request, supabase, {
    admin: true,
  });

  return supervisor;
};

export const loader: LoaderFunction = logCheck;
