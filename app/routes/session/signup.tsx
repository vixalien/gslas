import { ActionFunction, json } from "@remix-run/node";
import { Form, useActionData } from "@remix-run/react";
import { z } from "zod";

import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Description from "~/components/molecules/description";
import Input from "~/components/molecules/input";
import Note from "~/components/molecules/note";
import Select from "~/components/molecules/select";

export default function Login() {
  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Signup</h1>
      <Description title="Provide your credentials">
        Enter the required details to create an account. After you create your
        account, the administration of your group will have to approve the
        account before you can log in. You'll get a notification when your
        account is approved.
      </Description>
      <Spacer />
      <Form method="get">
        <Stack gap={12} column align="stretch">
          <Input name="names" label="Names" />
          <Input name="phone" label="Telephone" type="tel" />
          <Input name="email" label="E-mail" type="email" />
          <Select
            name="group"
            label="Saving Groups"
            options={[
              { text: "New", value: "new" },
              { divider: true },
              { text: "Group 1", value: "group-1" },
              { text: "Group 2", value: "group-2" },
              { text: "Group 3", value: "group-3" },
              { text: "Group 4", value: "group-4" },
            ]}
          />
          <Input name="password" label="Password" type="password" />
          <Spacer />
          <Stack
            gap={8}
            align="stretch"
            direction={{
              sm: "column",
              md: "row",
              lg: "row",
            }}
          >
            <Button type="submit">Sign Up</Button>
            <Button variant="inline" to="login">Login</Button>
          </Stack>
        </Stack>
      </Form>
    </div>
  );
}
