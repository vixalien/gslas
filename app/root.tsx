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

import { name } from "~/constants/app.json"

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
      </head>
      <body>
        <CustomApp>
          <Outlet />
        </CustomApp>
      </body>
    </html>
  );
}
