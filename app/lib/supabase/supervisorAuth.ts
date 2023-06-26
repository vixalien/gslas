import { redirect } from "@remix-run/node";
import { AuthApiError } from "@supabase/supabase-js";
import { omit } from "lodash";
import { z } from "zod";
import { createSupabaseAdmin, type SupabaseClient, type Tables } from ".";

const supervisorSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().email(),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => {
      return { message: "is not in the list of valid options" };
    },
  }),
  password: z.string().min(8).max(100),
  password_confirmation: z.string().min(8).max(100),
}).refine((data) => data.password === data.password_confirmation, {
  message: "doesn't match password",
  path: ["password_confirmation"],
});

export type SignupSupervisor = typeof supervisorSchema._type;

export const signUp = async (
  supabase: SupabaseClient,
  values: Record<string, string>,
) => {
  const supabaseAdmin = createSupabaseAdmin();

  const supervisor = supervisorSchema.parse(values);

  const { data: { user }, error: signupError } = await supabaseAdmin
    .auth
    .admin
    .createUser({
      email: supervisor.email,
      password: supervisor.password,
      email_confirm: true,
    });

  if (signupError) throw signupError;

  if (!supervisor) throw new Error("Couldn't sign up");
  if (signupError) throw signupError;

  const { error } = await supabase
    .from("supervisor")
    .upsert({
      ...omit(supervisor, ["password", "password_confirmation"]),
      id: user?.id,
    });

  if (error) {
    try {
      supabaseAdmin.auth.admin.deleteUser(user?.id!);
    } catch {}
    throw error;
  }

  return supervisor;
};

export const logIn = async (
  supabase: SupabaseClient,
  email: string,
  password: string,
) => {
  const { data: { session }, error } = await supabase
    .auth
    .signInWithPassword({
      email: email,
      password: password,
    });

  if (error) {
    console.log("error message", error);
    if ((error as AuthApiError).status !== 400) {
      error.message =
        `Couldn't log you in. An unexpected error happened: ${error.message}`;
    }
    throw error;
  } else if (error) {
    throw error;
  }

  if (!session) {
    throw new Error("No account with given email and password found");
  }

  return session;
};

export const getRawSupervisor = async (supabase: SupabaseClient) => {
  // await supabase.auth.setAuth(access_token);
  const { data: { user }, error } = await supabase
    .auth
    .getUser();

  if (error) throw error;
  if (!user) throw new Error("Not logged in!");
  return user;
};

interface GetSupervisorProps {
  showTerminated?: boolean;
  admin?: boolean;
  /** Redirect to login page if unauthenticated */
  login?: boolean;
}

export const getSupervisor = async (
  supabase: SupabaseClient,
  { showTerminated = false }: GetSupervisorProps = {},
) => {
  const rawSupervisor = await getRawSupervisor(supabase);

  const str = `*`;

  const query = supabase
    .from("supervisor")
    .select(str)
    .eq("id", rawSupervisor.id)
    .eq("terminated", false)
    .eq("active", true)
    .limit(1)
    .order("id");

  if (showTerminated === false) {
    query.eq("terminated", false);
  }

  const { data, error } = await query;

  if (error) throw error;
  if (!data.length) throw new Error("Not logged in!");
  return data[0] as AuthSupervisor;
};

type IsAuthenticated =
  & ((
    supabase: SupabaseClient,
    validateAndReturnSupervisor: true | GetSupervisorProps,
  ) => Promise<AuthSupervisor | false>)
  & ((
    supabase: SupabaseClient,
    validateAndReturnSupervisor?: false,
  ) => Promise<boolean>);

// @ts-ignore works
export const isAuthenticated: IsAuthenticated = async (
  supabase: SupabaseClient,
  options = false,
) => {
  const resp = await supabase.auth.getUser();
  if (!resp.data?.user) return false;
  if (options) {
    const supervisor = await getSupervisor(
      supabase,
      typeof options === "object" ? options : {},
    )
      .catch(() => false);
    return supervisor;
  } else {
    return true;
  }
};

export const _getNextURL = (
  request: string | URL | Request,
): URL | undefined => {
  const reqURL = new URL(request instanceof Request ? request.url : request);

  const url = reqURL.searchParams.has("next")
    ? new URL(reqURL.searchParams.get("next")!, reqURL)
    : new URL(reqURL);

  return (url.host === reqURL.host &&
      ["/su/login", "/"].includes(url.pathname))
    ? undefined
    : url;
};

export const getAuthenticatedSupervisor = async (
  request: Request,
  supabase: SupabaseClient,
  options?: GetSupervisorProps,
): Promise<AuthSupervisor> => {
  const redirectToLogin = () => {
    const next = _getNextURL(request);

    throw redirect(
      `/su/login${
        (next && !options?.admin)
          ? `?next=${encodeURIComponent(next.pathname)}`
          : ""
      }`,
    );
  };

  const supervisor = await isAuthenticated(supabase, options ? options : true)
    .catch(() => {
      redirectToLogin();
    });

  if (!supervisor) {
    if (options?.login !== false) {
      redirectToLogin();
    }
    throw new Error("Not logged in");
  }
  if (options?.admin && !supervisor.admin) {
    throw redirect("/supervisor");
  }
  return supervisor;
};

export type AuthSupervisor = Tables["supervisor"]["Row"];
