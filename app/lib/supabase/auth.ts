import { redirect } from "@remix-run/node";
import { omit } from "lodash";
import { z } from "zod";
import type { Tables } from ".";
import { supabase } from ".";
import { supabaseToken } from "./cookie";

const memberSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.preprocess((e) => e || undefined, z.string().email().optional()),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => {
      return { message: "is not in the list of valid options" };
    },
  }),
  idcard: z.string().length(16, "must be 16 digits").transform(Number),
  group_id: z.string().transform(Number),
  password: z.string().min(8).max(100),
  password_confirmation: z.string().min(8).max(100),
}).refine((data) => data.password === data.password_confirmation, {
  message: "doesn't match password",
  path: ["password_confirmation"],
});

export type SignupMember = typeof memberSchema._type;

export const signUp = async (values: Record<string, string>) => {
  const member = memberSchema.parse(values);

  const { user, error: signupError } = await supabase
    .auth
    .signUp({
      email: member.email,
      password: member.password,
    });

  if (signupError) throw signupError;

  if (!user) throw new Error("Couldn't sign up");
  if (signupError) throw signupError;

  const { error } = await supabase
    .from("member")
    .upsert({
      ...omit(member, ["password", "password_confirmation"]),
      id: user?.id,
    });

  if (error) {
    try {
      supabase.auth.api.deleteUser(user.id);
    } catch {}
    throw error;
  }

  return user;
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

export const getRawUser = async (access_token: string) => {
  await supabase.auth.setAuth(access_token);
  const { user, error } = await supabase
    .auth
    .api
    .getUser(access_token);

  if (error) throw error;
  if (!user) throw new Error("Not logged in!");
  return user;
};

interface GetUserProps {
  group?: boolean;
  showTerminated?: boolean;
  leader?: boolean;
  /** Redirect to login page if unauthenticated */
  login?: boolean;
}

export const getUser = async (
  access_token: string,
  { group = false, showTerminated = false, leader }: GetUserProps = {},
) => {
  const rawUser = await getRawUser(access_token);

  const str = `*${
    (group || showTerminated === false) ? ",group!group_id(name,id)" : ""
  }`;

  const query = supabase
    .from<Tables["member"]["Row"]>("member")
    .select(str)
    .eq("id", rawUser.id)
    .eq("terminated", false)
    .limit(1);

  if (leader !== undefined) {
    query.eq("leader", leader);
  }

  if (showTerminated == false) {
    query.eq("terminated", false);
    query.eq("group.terminated" as any, false);
  }

  const { data, error } = await query;

  if (error) throw error;
  if (!data.length) throw new Error("Not logged in!");
  return data[0] as AuthMember;
};

const getToken = async (request: Request) => {
  const cookieHeader = request.headers.get("Cookie");
  return await supabaseToken.parse(cookieHeader);
};

type IsAuthenticated =
  & ((
    request: Request,
    validateAndReturnUser: true | GetUserProps,
  ) => Promise<AuthMember | false>)
  & ((
    request: Request,
    validateAndReturnUser?: false,
  ) => Promise<boolean>);

// @ts-ignore works
export const isAuthenticated: IsAuthenticated = async (
  request,
  options = false,
) => {
  const token = await getToken(request);
  if (token) {
    if (options) {
      const user = await getUser(
        token,
        typeof options === "object" ? options : {},
      )
        .catch(() => false);
      return user;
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
      ["/session/login", "/"].includes(url.pathname))
    ? undefined
    : url;
};

export const getAuthenticatedUser = async (
  request: Request,
  options?: GetUserProps,
): Promise<AuthMember> => {
  const redirectToLogin = () => {
    const next = _getNextURL(request);

    throw redirect(
      `/session/login${
        next ? `?next=${encodeURIComponent(next.pathname)}` : ""
      }`,
    );
  };

  const user = await isAuthenticated(request, options ? options : true)
    .catch((error) => {
      console.log("got error", error);
      redirectToLogin();
    });

  if (!user) {
    if (options?.login !== false) {
      redirectToLogin();
    }
    throw new Error("Not logged in");
  }
  return user;
};

export type AuthMember = Tables["member"]["Row"];
