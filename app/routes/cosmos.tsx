import { useCallback, useState } from "react";
import { useEffect } from "react";
import type { HeadersFunction, V2_MetaFunction } from "@remix-run/node";
import type { LinksFunction } from "@remix-run/node";

/// @ts-ignore - is generated everytime by cosmos
import { decorators, fixtures, rendererConfig } from "~/cosmos.userdeps.js";

import styles from "~/styles/cosmos.css";
import micronsStyle from "~/../public/css/microns.css";

const shouldLoadCosmos = typeof window !== "undefined";

export const links: LinksFunction = () => {
  return [
    { rel: "stylesheet", href: styles },
    { rel: "stylesheet", href: micronsStyle },
  ];
};

export const headers: HeadersFunction = () => {
  return { "Access-Control-Allow-Origin": "*" };
};

export const meta: V2_MetaFunction = () => {
  return [
    { title: "GSLAs - Cosmos" },
  ];
};

function Cosmos() {
  const [cosmosLoaded, setCosmosLoaded] = useState(false);
  const loadRenderer = useCallback(async () => {
    /// @ts-ignore - works
    const { mountDomRenderer } = (await import("react-cosmos/dom")).default;
    console.log("options", {
      decorators,
      fixtures,
      rendererConfig: {
        ...rendererConfig,
        containerQuerySelector: "body",
      },
    });
    mountDomRenderer({
      decorators,
      fixtures,
      rendererConfig: {
        ...rendererConfig,
        containerQuerySelector: "body",
      },
    } as any);
  }, []);

  useEffect(() => {
    if (shouldLoadCosmos && !cosmosLoaded) {
      loadRenderer();
      setCosmosLoaded(true);
    }
  }, [loadRenderer, cosmosLoaded]);

  return <div className="cosmos-container" />;
}

export default Cosmos;
