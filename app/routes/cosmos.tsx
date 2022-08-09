import { useCallback, useState } from "react";
import { useEffect } from "react";
import { HeadersFunction, LinksFunction } from "@remix-run/node";

/// @ts-ignore - is generated everytime by cosmos
import { decorators, fixtures, rendererConfig } from "~/cosmos.userdeps.js";

const shouldLoadCosmos = typeof window !== "undefined" &&
  process.env.NODE_ENV === "development";

import styles from "~/styles/cosmos.css";
import micronsStyle from "~/../public/microns/microns.css";

export function links() {
  return [
    { rel: "stylesheet", href: styles },
    { rel: "stylesheet", href: micronsStyle },
  ];
}

export const headers: HeadersFunction = () => {
  return { "Access-Control-Allow-Origin": "*" };
};

export default function Cosmos() {
  const [cosmosLoaded, setCosmosLoaded] = useState(false);
  const loadRenderer = useCallback(async () => {
    /// @ts-ignore - works
    const { mountDomRenderer } = (await import("react-cosmos/dom")).default;
    mountDomRenderer({ decorators, fixtures, rendererConfig } as any);
  }, []);

  useEffect(() => {
    if (shouldLoadCosmos && !cosmosLoaded) {
      loadRenderer();
      setCosmosLoaded(true);
    }
  }, []);
  return null;
}
