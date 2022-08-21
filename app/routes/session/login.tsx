import { ActionFunction, json } from "@remix-run/node";
import { Form, useTransition } from "@remix-run/react";
import { z } from "zod";
import Icons from "~/components/atoms/icons";

import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Input from "~/components/molecules/input";
import Note from "~/components/molecules/note";
import CustomForm from "~/components/organisms/form";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";

interface Login {
  username: string;
  password: string;
}

export default function Login() {
  const transition = useTransition();
  const parsedData = useParsedActionData<Login>();
  const { values, errors, hasErrors, errorType } = parsedData;

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Login</h1>
      {hasErrors
        ? (
          <>
            <Note type="error">
              {errorType === "validation"
                ? "The data you provided is invalid. Please double check and try again."
                : `An unexpected error occured: ${
                  (errors as any)?.name?.toString()
                }`}
            </Note>
            <Spacer />
          </>
        )
        : null}
      <CustomForm
        data={parsedData}
        method="post"
        schema={[
          {
            component: "input",
            name: "username",
            label: "E-mail",
            required: true,
            type: "email",
            prefix: <Icons.User />,
          },
          {
            component: "input",
            type: "password",
            name: "password",
            label: "Password",
            required: true,
            prefix: <Icons.Lock />,
          },
          {
            component: "button",
            type: "submit",
            name: "submit",
            children: "Log in",
            submitting: "Logging in..",
          },
        ]}
      >
        <Spacer block={0.5} />
        <Stack
          gap={8}
          direction={{
            sm: "column",
            md: "row",
            lg: "row",
          }}
        >
          <Button variant="inline" to="signup" flex>Sign up</Button>
          <Button variant="ghost" flex>Forgot password</Button>
        </Stack>
      </CustomForm>
    </div>
  );
}

const memberSchema = z.object({
  username: z.string().min(1).email(),
  password: z.string().min(1),
});

export const action: ActionFunction = async ({ request }) => {
  const values = await getFormObject(request);

  try {
    const data = memberSchema.parse(values);
    return json({ values });
  } catch (errors) {
    return json({ errors: normalizeErrors<keyof Login>(errors), values });
  }
};
