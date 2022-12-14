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
import { supabaseClient } from "~/lib/supabase";

import {
  EditSupervisor,
  Supervisor,
  SupervisorPage,
  supervisorSelect,
  Warnings,
} from "~/components/templates/supervisor";

const SupervisorView = () => {
  const loaderData = useParsedLoaderData<Supervisor>();
  const actionData = useParsedActionData<Supervisor>();

  const transition = useTransition();

  if (transition.submission) {
    return (
      <SupervisorPage
        supervisor={{
          ...loaderData.values,
          ...actionData.values,
          ...Object.fromEntries(transition.submission.formData) as any,
        }}
      />
    );
  }

  return (
    <Stack column style={{ maxWidth: 600 }} align="stretch">
      <h1>Edit Supervisor</h1>

      <Warnings
        terminated={loaderData.values.terminated ?? false}
      />
      <EditSupervisor
        data={actionData.hasErrors ? actionData : loaderData}
        button="Update Supervisor"
        submitting="Updating Supervisor..."
        editing={true}
      />
    </Stack>
  );
};

export default SupervisorView;

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const id = params.supervisorId;

  const { data, error } = await supabase
    .from("supervisor")
    .select("*")
    .eq("id", id);

  if (error) throw error;
  const supervisor = data[0];
  if (!supervisor) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return json({ values: supervisor });
};

const supervisorSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().min(1).email(),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => {
      return { message: "is not in the list of valid options" };
    },
  }),
  idcard: z.string().length(16, "must be 16 digits").transform(Number),
  active: z.preprocess((val) => !!val, z.boolean()).default(false),
  admin: z.preprocess((val) => !!val, z.boolean()).default(false),
  terminated: z.preprocess((val) => !!val, z.boolean()).default(false),
});

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  if (!params.supervisorId) throw new Response("Not Found", { status: 404 });

  const id = params.supervisorId;
  const values = await getFormObject(request);

  try {
    const supervisor = supervisorSchema.parse(values);
    const { data, error } = await supabase
      .from("supervisor")
      .update(supervisor)
      .match({ id });

    if (supervisor.email) {
      const { error } = await supabase
        .auth.admin.updateUserById(id, {
          email: supervisor.email,
        });

      if (error) throw error;
    }

    if (error) throw error;
    return redirect(`/supervisor/supervisors/${params.supervisorId}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Supervisor>(errors),
      values,
    });
  }
};
