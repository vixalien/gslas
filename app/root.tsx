import type { LoaderFunction, V2_MetaFunction } from "@remix-run/node";
import type { ErrorResponse } from "@remix-run/router";
import {
  isRouteErrorResponse,
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useFetchers,
  useLoaderData,
  useRouteError,
  useTransition,
} from "@remix-run/react";
import { Toaster } from "react-hot-toast";
import { z } from "zod";
import { parse } from "cookie";
import NProgress from "nprogress";
import nProgressStyles from "nprogress/nprogress.css";

import styles from "~/styles/app.css";
import shownStyles from "~/../public/css/shown.css";
import micronsStyle from "~/../public/css/microns.css";

import { customErrorMap } from "./lib/zod";

import { name } from "~/constants/app.json";
import Description from "./components/molecules/description";
import Note from "./components/molecules/note";
import Spacer from "./components/atoms/spacer";
import {
  AppLocalizationProvider,
  l10nHelper,
  LOCALE_KEY_NAME,
  useFluent,
} from "./lib/l10n";
import { negotiateLanguages } from "@fluent/langneg";
import { useEffect, useMemo } from "react";
import Button from "./components/molecules/button";
import LanguageSwitcher from "./components/templates/nav/language-switcher";
import { Sidebar } from "./components/organisms/navbar";
import Icons from "./components/atoms/icons";
import Stack from "./components/atoms/stack";

export function links() {
  return [
    { rel: "stylesheet", href: styles },
    { rel: "stylesheet", href: micronsStyle },
    { rel: "stylesheet", href: nProgressStyles },
    { rel: "stylesheet", href: shownStyles },
  ];
}

export const meta: V2_MetaFunction = () => {
  return [
    { charSet: "utf-8" },
    { title: name },
    { name: "viewport", content: "width=device-width,initial-scale=1" },
  ];
};

z.setErrorMap(customErrorMap);

export const CustomApp = ({ children }: { children: any }) => {
  return (
    <>
      <Toaster position="bottom-right" />
      {children}
      <ScrollRestoration />
      <Scripts />
      <LiveReload />
    </>
  );
};

export default function App() {
  const { languages, messages } = useLoaderData<
    { languages: string[]; messages: [string, string][] }
  >();

  const transition = useTransition();

  const fetchers = useFetchers();

  const state = useMemo<"idle" | "loading">(
    function getGlobalState() {
      let states = [
        transition.state,
        ...fetchers.map((fetcher) => fetcher.state),
      ];
      if (states.every((state) => state === "idle")) return "idle";
      return "loading";
    },
    [transition.state, fetchers],
  );

  useEffect(() => {
    if (state === "loading") NProgress.start();
    if (state === "idle") NProgress.done();
  }, [transition.state]);

  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
        <noscript>
          <style>{`.iff-javascript-enabled{display:none;}`}</style>
        </noscript>
      </head>
      <body>
        <CustomApp>
          <AppLocalizationProvider languages={languages} messages={messages}>
            <Outlet />
          </AppLocalizationProvider>
        </CustomApp>
      </body>
    </html>
  );
}

export const loader: LoaderFunction = async ({ request }) => {
  const cookieLocales = parse(
    request.headers.get("Cookie") || "",
  )[LOCALE_KEY_NAME]?.split(",") || [];

  const browserLocales = (request.headers.get("Accept-Language") || "")
    .split(",")
    .filter((e) => !!e)
    // remove options
    .map((lang) => lang.split(";")[0]);

  const locales = [...cookieLocales, ...browserLocales]
    .filter((e) => !!e)
    .filter((e, i, a) => a.indexOf(e) === i);

  const currentLocales = negotiateLanguages(
    locales,
    Object.keys(l10nHelper.AVAILABLE_LOCALES),
    { defaultLocale: l10nHelper.DEFAULT_LOCALE },
  );

  const messages = currentLocales
    .map((locale) => l10nHelper._readMessagesSync(locale))
    .filter((item) => !!item)
    .flat() as [string, string][];

  return {
    languages: currentLocales,
    messages,
  };
};

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <>
        <AppLocalizationProvider languages={[]} messages={[]}>
          <CatchComponent error={error} />
        </AppLocalizationProvider>
      </>
    );
  }

  return (
    <html>
      <head>
        <title>Oh no!</title>
        <Meta />
        <Links />
      </head>
      <body
        style={{
          maxWidth: 600,
          margin: "30px auto",
          wordWrap: "break-word",
          padding: "0 10px",
          width: "100%",
        }}
      >
        <h1>Application Error!</h1>
        <Spacer />
        <Note variant="contrast" type="success">
          The error has been reported and will be fixed as soon as possible.
        </Note>
        <Spacer />
        {error instanceof Error
          ? (
            <>
              <Description title="Error name">
                {error.name}
              </Description>
              <Description title="Error message">
                {error.message}
              </Description>
              {error.stack
                ? (
                  <Description title="Error stack">
                    <pre>{error.stack}</pre>
                  </Description>
                )
                : null}
            </>
          )
          : (
            <>
              <Description title="Error message">
                {error}
              </Description>
            </>
          )}
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}

export const CatchComponent = ({ error }: { error: ErrorResponse }) => {
  const { _ } = useFluent();

  console.log("error", error.data, error.error);

  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
        <noscript>
          <style>{`.iff-javascript-enabled{display:none;}`}</style>
        </noscript>
      </head>
      <body>
        <CustomApp>
          <AppLocalizationProvider languages={[]} messages={[]}>
            <Sidebar
              title={name}
              links={[
                {
                  text: _("login"),
                  to: "/session/login",
                },
                {
                  text: _("signup"),
                  to: "/session/signup",
                },
              ]}
              content={
                <Stack column>
                  <h1>{error.status} - {error.statusText}</h1>
                  <Spacer />
                  <Button to="/" prefix={<Icons.LeftArrow />}>
                    Back to {name}
                  </Button>
                  <Spacer />
                  {error.error
                    ? (
                      <>
                        <Description title="Error name">
                          {error.error.name}
                        </Description>
                        <Description title="Error message">
                          {error.error.message}
                        </Description>
                        {error.error.stack
                          ? (
                            <Description title="Error stack">
                              <pre>{error.error.stack}</pre>
                            </Description>
                          )
                          : null}
                      </>
                    )
                    : (
                      <>
                        <Description title="Error message">
                          {error.data}
                        </Description>
                      </>
                    )}
                </Stack>
              }
              extra={<LanguageSwitcher />}
            />
          </AppLocalizationProvider>
        </CustomApp>
      </body>
    </html>
  );
};
