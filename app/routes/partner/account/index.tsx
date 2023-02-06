import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { Partner, PartnerPage } from "~/components/templates/partner";
import { supabaseClient } from "~/lib/supabase";
import { getAuthenticatedPartner } from "~/lib/supabase/partnerAuth";

const Account = () => {
  const { partner } = useLoaderData<LoaderData>();

  return (
    <PartnerPage
      partner={partner}
      showLinks={false}
      profile={true}
    />
  );
};

interface LoaderData {
  partner: Partner;
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const partner = await getAuthenticatedPartner(request, supabase);

  return { partner } as LoaderData;
};

export default Account;
