import { CustomApp } from "~/root";
import { MemoryRouter } from "react-router-dom";
import { useEffect, useState } from "react";
import { createTransitionManager } from "@remix-run/react/dist/transition";
import * as RemixComponents from "@remix-run/react/dist/components";

const Decorator = ({ children }: { children: any }) => {
  const [result, setResult] = useState<any | null>(null);

  const clientRoutes = [
    {
      id: "idk",
      path: "idk",
      hasLoader: true,
      element: "",
      module: "",
      action: () => null,
    },
  ];

  let context = {
    routeModules: {
      idk: {
        default: () => (
          <CustomApp>
            {children}
          </CustomApp>
        ),
      },
    },
    manifest: {
      routes: {
        idk: {
          hasLoader: true,
          hasAction: false,
          hasCatchBoundary: false,
          hasErrorBoundary: false,
          id: "idk",
          module: "idk",
        },
      },
      entry: { imports: [], module: "" },
      url: "",
      version: "",
    },
    matches: [],
    clientRoutes,
    routeData: {},
    appState: {} as any,
    transitionManager: createTransitionManager({
      routes: clientRoutes,
      location: {
        key: "default",
        hash: "#hello",
        pathname: "/",
        search: "?a=b",
        state: {},
      },
      loaderData: {},
      onRedirect(to, state?) {
        console.log("redirected");
      },
    }),
  };

  const load = async () => {
    const { RemixEntryContext, RemixRoute } = await import(
      /// @ts-expect-error
      "@remix-run/react/dist/esm/components"
    ) as typeof RemixComponents;

    setResult(
      <RemixEntryContext.Provider value={context}>
        <MemoryRouter>
          hello
          <RemixRoute id="idk" />
        </MemoryRouter>,
      </RemixEntryContext.Provider>,
    );
  };

  useEffect(() => {
    load();
  }, []);

  if (!result) return <>Loading...</>;

  if (result) return result;
};
export default Decorator;
