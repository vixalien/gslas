import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import type { Partner } from "~/components/templates/partner";
import { PartnerPage } from "~/components/templates/partner";

import { supabaseClient } from "~/lib/supabase";

const PartnerView = () => {
  const data = useLoaderData<LoaderData>();

  return <PartnerPage partner={data.partner} />;
};

export default PartnerView;

interface LoaderData {
  partner: Partner;
}

export const loader: LoaderFunction = async ({ request, params }) => {
  const id = params.partnerId;
  const { supabase } = await supabaseClient(request);

  const { data, error } = await supabase
    .from("partner")
    .select("*")
    .eq("id", id);

  if (error) throw error;
  const partner = data[0];
  if (!partner) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return { partner } as LoaderData;
};
