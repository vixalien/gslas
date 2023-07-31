import { redirect } from "@remix-run/node";
import { AuthApiError } from "@supabase/supabase-js";
import { omit } from "lodash";
import { z } from "zod";
import { createSupabaseAdmin, type SupabaseClient, type Tables } from ".";

const partnerSchema = z.object({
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

export type SignupPartner = typeof partnerSchema._type;

export const signUp = async (
  supabase: SupabaseClient,
  values: Record<string, string>,
) => {
  const supabaseAdmin = createSupabaseAdmin();

  const partner = partnerSchema.parse(values);

  const { data: { user }, error: signupError } = await supabaseAdmin
    .auth
    .admin
    .createUser({
      email: partner.email,
      password: partner.password,
      email_confirm: true,
    });

  if (signupError) throw signupError;

  if (!partner) throw new Error("Couldn't sign up");
  if (signupError) throw signupError;

  const { error } = await supabase
    .from("partner")
    .upsert({
      ...omit(partner, ["password", "password_confirmation"]),
      id: user?.id!,
    });

  if (error) {
    try {
      supabaseAdmin.auth.admin.deleteUser(user?.id!);
    } catch {}
    throw error;
  }

  return partner;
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

export const getRawPartner = async (supabase: SupabaseClient) => {
  // await supabase.auth.setAuth(access_token);
  const { data: { user }, error } = await supabase
    .auth
    .getUser();

  if (error) throw error;
  if (!user) throw new Error("Not logged in!");
  return user;
};

interface GetPartnerProps {
  showTerminated?: boolean;
  /** Redirect to login page if unauthenticated */
  login?: boolean;
}

export const getPartner = async (
  supabase: SupabaseClient,
  { showTerminated = false }: GetPartnerProps = {},
) => {
  const rawPartner = await getRawPartner(supabase);

  const str = `*`;

  const query = supabase
    .from("partner")
    .select(str)
    .eq("id", rawPartner.id)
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
  return data[0] as AuthPartner;
};

type IsAuthenticated =
  & ((
    supabase: SupabaseClient,
    validateAndReturnPartner: true | GetPartnerProps,
  ) => Promise<AuthPartner | false>)
  & ((
    supabase: SupabaseClient,
    validateAndReturnPartner?: false,
  ) => Promise<boolean>);

// @ts-ignore works
export const isAuthenticated: IsAuthenticated = async (
  supabase: SupabaseClient,
  options = false,
) => {
  const resp = await supabase.auth.getUser();
  if (!resp.data?.user) return false;
  if (options) {
    const partner = await getPartner(
      supabase,
      typeof options === "object" ? options : {},
    )
      .catch(() => false);
    return partner;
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
      ["/pu/login", "/"].includes(url.pathname))
    ? undefined
    : url;
};

export const getAuthenticatedPartner = async (
  request: Request,
  supabase: SupabaseClient,
  options?: GetPartnerProps,
): Promise<AuthPartner> => {
  const redirectToLogin = () => {
    const next = _getNextURL(request);

    throw redirect(
      `/pu/login${(next) ? `?next=${encodeURIComponent(next.pathname)}` : ""}`,
    );
  };

  const partner = await isAuthenticated(supabase, options ? options : true)
    .catch(() => {
      redirectToLogin();
    });

  if (!partner) {
    if (options?.login !== false) {
      redirectToLogin();
    }
    throw new Error("Not logged in");
  }
  return partner;
};

export type AuthPartner = Tables["partner"]["Row"];
