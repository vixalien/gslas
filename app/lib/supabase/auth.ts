import { redirect } from "@remix-run/node";
import {
  AuthApiError,
  SupabaseClient as RawSupabaseClient,
} from "@supabase/supabase-js";
import { omit } from "lodash";
import { z } from "zod";
import { createSupabaseAdmin, Database, Tables } from ".";
import { capitalize } from "written";

export type SupabaseClient = RawSupabaseClient<Database>;

const sql_date = z
  .preprocess(
    (val) => new Date(val as string).toISOString().split("T")[0],
    z.string(),
  )
  .default(new Date().toISOString().split("T")[0]);

const memberSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().email(),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => {
      return { message: "is not in the list of valid options" };
    },
  }),
  group_id: z.string().transform(Number),
  password: z.string().min(8).max(100),
  password_confirmation: z.string().min(8).max(100),
  joined: sql_date,
  country: z.string().trim().min(1).transform(capitalize),
  province: z.string().trim().min(1).transform(capitalize),
  district: z.string().trim().min(1).transform(capitalize),
  sector: z.string().trim().min(1).transform(capitalize),
  cell: z.string().trim().min(1).transform(capitalize),
  village: z.string().trim().min(1).transform(capitalize),
}).refine((data) => data.password === data.password_confirmation, {
  message: "doesn't match password",
  path: ["password_confirmation"],
});

export type SignupMember = typeof memberSchema._type;

export const signUp = async (
  supabase: SupabaseClient,
  values: Record<string, string>,
) => {
  const supabaseAdmin = createSupabaseAdmin();

  const member = memberSchema.parse(values);

  const { data: { user }, error: signupError } = await supabaseAdmin
    .auth
    .admin
    .createUser({
      email: member.email,
      password: member.password,
      email_confirm: true,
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
      supabaseAdmin.auth.admin.deleteUser(user.id);
    } catch {}
    throw error;
  }

  return user;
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

export const getRawUser = async (
  supabase: SupabaseClient,
) => {
  //await supabase.auth.setAuth(access_token);
  const { data: { user }, error } = await supabase
    .auth
    .getUser();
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
  supabase: SupabaseClient,
  { group = false, showTerminated = false, leader }: GetUserProps = {},
) => {
  const rawUser = await getRawUser(supabase);

  const str = `*${
    (group || showTerminated === false) ? ",group!group_id(name,id)" : ""
  }` as const;

  const query = supabase
    .from("member")
    .select(str as "*,group!group_id(name,id)")
    .eq("id", rawUser.id)
    .eq("terminated", false)
    .eq("active", true)
    .limit(1)
    .order("id");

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

type IsAuthenticated =
  & ((
    supabase: SupabaseClient,
    validateAndReturnUser: true | GetUserProps,
  ) => Promise<AuthMember | false>)
  & ((
    supabase: SupabaseClient,
    validateAndReturnUser?: false,
  ) => Promise<boolean>);

// @ts-ignore works
export const isAuthenticated: IsAuthenticated = async (
  supabase: SupabaseClient,
  options = false,
) => {
  // const token = await getToken(supabase);
  const resp = await supabase.auth.getUser();
  if (!resp.data?.user) return false;
  if (options) {
    const user = await getUser(
      supabase,
      typeof options === "object" ? options : {},
    )
      .catch(() => false);
    return user;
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
      ["/session/login", "/"].includes(url.pathname))
    ? undefined
    : url;
};

export const getAuthenticatedUser = async (
  request: Request,
  supabase: SupabaseClient,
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

  const user = await isAuthenticated(supabase, options ? options : true)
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
