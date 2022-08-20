import { Form } from "@remix-run/react";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Input from "~/components/molecules/input";

export default function Login() {
  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Login</h1>
      <Form method="get">
        <Stack gap={12} column align="stretch">
          <Input name="username" label="E-mail" />
          <Input name="password" label="Password" />
          <Spacer />
          <Stack gap={8} column align="stretch">
            <Button type="submit">Login</Button>
            <Button variant="inline" to="signup">Sign up</Button>
            <Button variant="ghost">Forgot password</Button>
          </Stack>
        </Stack>
      </Form>
    </div>
  );
}
