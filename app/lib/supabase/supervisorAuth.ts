import { redirect } from "@remix-run/node";
import { omit } from "lodash";
import { z } from "zod";
import type { Tables } from ".";
import { supabase } from ".";
import { supabaseToken } from "./cookie";

const supervisorSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.preprocess((e) => e || undefined, z.string().email().optional()),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => {
      return { message: "is not in the list of valid options" };
    },
  }),
  idcard: z.string().length(16, "must be 16 digits").transform(Number),
  password: z.string().min(8).max(100),
  password_confirmation: z.string().min(8).max(100),
}).refine((data) => data.password === data.password_confirmation, {
  message: "doesn't match password",
  path: ["password_confirmation"],
});

export type SignupSupervisor = typeof supervisorSchema._type;

export const signUp = async (values: Record<string, string>) => {
  const supervisor = supervisorSchema.parse(values);

  const { user, error: signupError } = await supabase
    .auth
    .signUp({
      email: supervisor.email,
      password: supervisor.password,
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
      supabase.auth.api.deleteUser(user?.id!);
    } catch {}
    throw error;
  }

  return supervisor;
};

export const logIn = async (email: string, password: string) => {
  const { session, error } = await supabase
    .auth
    .signIn({
      email: email,
      password: password,
    });

  if (error && error.status !== 400) {
    // @ts-expect-error custom
    error.original_message = error.message;
    error.message = "Couldn't log you in. An unexpected error happened";
    throw error;
  } else if (error) {
    throw error;
  }

  if (!session) {
    throw new Error("No account with given email and password found");
  }

  return session;
};

export const getRawSupervisor = async (access_token: string) => {
  await supabase.auth.setAuth(access_token);
  const { user, error } = await supabase
    .auth
    .api
    .getUser(access_token);

  if (error) throw error;
  if (!user) throw new Error("Not logged in!");
  return user;
};

interface GetSupervisorProps {
  group?: boolean;
  showTerminated?: boolean;
  leader?: boolean;
  /** Redirect to login page if unauthenticated */
  login?: boolean;
}

export const getSupervisor = async (
  access_token: string,
  { group = false, showTerminated = false, leader }: GetSupervisorProps = {},
) => {
  const rawSupervisor = await getRawSupervisor(access_token);

  const str = `*`;

  const query = supabase
    .from<Tables["supervisor"]["Row"]>("supervisor")
    .select(str)
    .eq("id", rawSupervisor.id)
    .limit(1);

  if (showTerminated === false) {
    query.eq("terminated", false);
  }

  const { data, error } = await query;

  if (error) throw error;
  if (!data.length) throw new Error("Not logged in!");
  return data[0] as AuthSupervisor;
};

const getToken = async (request: Request) => {
  const cookieHeader = request.headers.get("Cookie");
  return await supabaseToken.parse(cookieHeader);
};

type IsAuthenticated =
  & ((
    request: Request,
    validateAndReturnSupervisor: true | GetSupervisorProps,
  ) => Promise<AuthSupervisor | false>)
  & ((
    request: Request,
    validateAndReturnSupervisor?: false,
  ) => Promise<boolean>);

// @ts-ignore works
export const isAuthenticated: IsAuthenticated = async (
  request,
  options = false,
) => {
  const token = await getToken(request);
  if (token) {
    if (options) {
      const supervisor = await getSupervisor(
        token,
        typeof options === "object" ? options : {},
      )
        .catch(() => false);
      return supervisor;
    } else {
      return true;
    }
  } else {
    return false;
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
      ["/supervisor-auth/login", "/"].includes(url.pathname))
    ? undefined
    : url;
};

export const getAuthenticatedSupervisor = async (
  request: Request,
  options?: GetSupervisorProps,
): Promise<AuthSupervisor> => {
  const redirectToLogin = () => {
    const next = _getNextURL(request);

    throw redirect(
      `/supervisor-auth/login${
        next ? `?next=${encodeURIComponent(next.pathname)}` : ""
      }`,
    );
  };

  const supervisor = await isAuthenticated(request, options ? options : true)
    .catch((error) => {
      console.log("got error", error);
      redirectToLogin();
    });

  if (!supervisor) {
    if (options?.login !== false) {
      redirectToLogin();
    }
    throw new Error("Not logged in");
  }
  return supervisor;
};

export type AuthSupervisor = Tables["supervisor"]["Row"];
