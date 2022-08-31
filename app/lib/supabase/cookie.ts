import { createCookie } from "@remix-run/node";

export const supabaseToken = createCookie("sb:token", {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 604_800,
});

export const getCookie = (request: Request) => {
  return (supabaseToken.parse(request.headers.get("Cookie"))) || {};
};

type Params = Parameters<typeof supabaseToken.serialize>;

export const serialize = (...params: Params) => {
  return supabaseToken.serialize(...params);
};
