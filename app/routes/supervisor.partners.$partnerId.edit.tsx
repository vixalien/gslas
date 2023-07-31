import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { useTransition } from "@remix-run/react";
import { z } from "zod";

import Stack from "~/components/atoms/stack";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import { createSupabaseAdmin, supabaseClient } from "~/lib/supabase";

import {
  EditPartner,
  Partner,
  PartnerPage,
  Warnings,
} from "~/components/templates/partner";

const PartnerView = () => {
  const loaderData = useParsedLoaderData<Partner>();
  const actionData = useParsedActionData<Partner>();

  const transition = useTransition();

  if (transition.submission) {
    return (
      <PartnerPage
        partner={{
          ...loaderData.values,
          ...actionData.values,
          ...Object.fromEntries(transition.submission.formData) as any,
        }}
      />
    );
  }

  return (
    <Stack column style={{ maxWidth: 600 }} align="stretch">
      <h1>Edit Partner</h1>

      <Warnings
        terminated={loaderData.values.terminated ?? false}
      />
      <EditPartner
        data={actionData.hasErrors ? actionData : loaderData}
        button="Update Partner"
        submitting="Updating Partner..."
        editing={true}
      />
    </Stack>
  );
};

export default PartnerView;

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);

  const id = params.partnerId;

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
  return json({ values: partner });
};

const partnerSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().min(1).email(),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => {
      return { message: "is not in the list of valid options" };
    },
  }),
  active: z.preprocess((val) => !!val, z.boolean()).default(false),
  terminated: z.preprocess((val) => !!val, z.boolean()).default(false),
});

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const supabaseAdmin = createSupabaseAdmin();
  
  if (!params.partnerId) throw new Response("Not Found", { status: 404 });

  const id = params.partnerId;
  const values = await getFormObject(request);

  try {
    const partner = partnerSchema.parse(values);

    const { data, error } = await supabase
      .from("partner")
      .update(partner)
      .match({ id });

    if (partner.email) {
      const { error } = await supabaseAdmin
        .auth.admin.updateUserById(id, {
          email: partner.email,
        });

      if (error) throw error;
    }

    if (error) throw error;
    return redirect(`/supervisor/partners/${params.partnerId}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Partner>(errors),
      values,
    });
  }
};
