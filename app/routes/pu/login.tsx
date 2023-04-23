import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData, useLocation } from "@remix-run/react";
import { z } from "zod";
import Icons from "~/components/atoms/icons";

import Spacer from "~/components/atoms/spacer";
import Button from "~/components/molecules/button";
import Note from "~/components/molecules/note";
import CustomForm from "~/components/organisms/form";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { T, useFluent } from "~/lib/l10n";
import { serialize, supabaseClient } from "~/lib/supabase";
import {
  _getNextURL,
  AuthPartner,
  isAuthenticated,
  logIn,
} from "~/lib/supabase/partnerAuth";

interface ILogin {
  username: string;
  password: string;
}

const useNext = () => {
  const url = useLocation();
  const params = new URLSearchParams(url.search);

  if (params.has("next")) {
    return decodeURIComponent(params.get("next")!);
  } else {
    return null;
  }
};

export default function Login() {
  const { user } = useLoaderData<{ user: AuthPartner }>();
  const parsedData = useParsedActionData<ILogin>();
  const { errors, hasErrors, errorType } = parsedData;
  const anyErrors = errors as any;

  const { _ } = useFluent();

  const next = useNext();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Partner Login</h1>
      <Spacer />
      {hasErrors
        ? (
          <>
            {console.log("error", errors)}
            <Note type="error">
              {errorType === "validation"
                ? "The data you provided is invalid. Please double check and try again."
                : `${anyErrors?.message?.toString()}`}
              {(anyErrors.code || anyErrors.status)
                ? ` (Code: ${anyErrors.code || anyErrors.status})`
                : null}
            </Note>
            <Spacer />
          </>
        )
        : null}
      {user
        ? (
          <>
            <Note type="warning" variant="contrast">
              <T
                id="already-logged-in"
                vars={{ user: user.names }}
                elems={{
                  b: <b />,
                }}
              >
                <>
                  User <b>{user.names}</b> is already logged in.{" "}
                </>
              </T>
              <Link to={next ? next : "/partner"} className="link-text text">
                Go to {next ? "page" : "dashboard"}
              </Link>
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
            label: _("email"),
            required: true,
            type: "email",
            autoComplete: "email",
            prefix: <Icons.User />,
          },
          {
            component: "input",
            type: "password",
            name: "password",
            label: _("password"),
            required: true,
            autoComplete: "current-password",
            prefix: <Icons.Lock />,
          },
          {
            component: "spacer",
            name: "button-spacer",
            block: 0.5,
          },
          {
            component: "button",
            type: "submit",
            name: "submit",
            children: _("login"),
            submitting: "Logging in..",
          },
        ]}
      >
        <Spacer block={.5} />
        <div>
          <T id="no-account-yet">
            <h5>No account yet?</h5>
          </T>
          <T id="signup">
            <Button variant="inline" to="/pu/signup" flex>
              Sign Up
            </Button>
          </T>
        </div>
      </CustomForm>
    </div>
  );
}

const partnerSchema = z.object({
  username: z.string().min(1).email(),
  password: z.string().min(1),
});

export const action: ActionFunction = async ({ request }) => {
  const { supabase, response } = supabaseClient(request);
  const values = await getFormObject(request);

  try {
    const login = partnerSchema.parse(values);

    await logIn(
      supabase,
      login.username,
      login.password,
    );

    const { data, error } = await supabase
      .from("partner")
      .select("terminated,active")
      .eq("email", login.username)
      .limit(1)
      .order("id");

    if (error) throw error;

    const user = data[0];

    if (!user) {
      throw new Error("Can't find your account.");
    }

    if (user.terminated) {
      throw new Error("Your account has been deleted.");
    }

    if (!user.active) {
      throw new Error("Your account has not been activated yet.");
    }

    const next = _getNextURL(request);

    console.log("next", next);

    return redirect(next?.pathname || "/partner/account", {
      headers: response.headers,
    });
  } catch (errors) {
    return json({ errors: normalizeErrors<keyof ILogin>(errors), values });
  }
};

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await isAuthenticated(supabase, true);

  return json({
    user,
  });
};
