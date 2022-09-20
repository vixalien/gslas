import type { MetaFunction } from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { Toaster } from "react-hot-toast";
import { z } from "zod";

import styles from "~/styles/app.css";
import micronsStyle from "~/../public/css/microns.css";

import { customErrorMap } from "./lib/zod";

import { name } from "~/constants/app.json";
import Description from "./components/molecules/description";
import Note from "./components/molecules/note";
import Spacer from "./components/atoms/spacer";

export function links() {
  return [
    { rel: "stylesheet", href: styles },
    { rel: "stylesheet", href: micronsStyle },
  ];
}

export const meta: MetaFunction = () => ({
  charset: "utf-8",
  title: name,
  viewport: "width=device-width,initial-scale=1",
});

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
          <Outlet />
        </CustomApp>
      </body>
    </html>
  );
}

export function ErrorBoundary({ error, ...data }: any) {
  console.error(error);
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
                    {error.stack}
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
