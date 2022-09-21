import { Children, ReactNode, useEffect, useState } from "react";
import fs from "fs";
import { join, relative } from "path";

import { negotiateLanguages } from "@fluent/langneg";
import { FluentBundle, FluentResource } from "@fluent/bundle";
import {
  LocalizationProvider,
  Localized,
  ReactLocalization,
  useLocalization,
} from "@fluent/react";
import directoryTree from "directory-tree";

export const useFluent = () => {
  const { l10n } = useLocalization();

  return {
    _: l10n.getString,
    l10n,
  };
};

export const T = Localized;

// const ftl: Record<string, URL> = {
//   "en-US": new URL("../public/en-US.ftl", import.meta.url),
//   pl: new URL("../public/pl.ftl", import.meta.url),
// };

const ftl: Record<string, string> = {
  en: "en.ftl",
  rw: "rw.ftl",
  fr: "fr.ftl",
};

const DEFAULT_LOCALE = "en";
const AVAILABLE_LOCALES = {
  en: "English",
  rw: "Kinyarwanda",
  fr: "French",
};

async function fetchMessages(
  locale: string,
  prefix = ".",
): Promise<[string, string]> {
  const base = location.origin;
  let response = await fetch(new URL(prefix + ftl[locale], base));
  let messages = await response.text();
  return [locale, messages];
}

function readMessagesSync(
  locale: string,
  prefix = "/translations/",
): [string, string] {
  const data = fs.readFileSync(
    join(process.cwd(), "public", prefix, ftl[locale]),
  )
    .toString();
  return [locale, data];
}

function* lazilyParsedBundles(fetchedMessages: Array<[string, string]>) {
  for (let [locale, messages] of fetchedMessages) {
    let resource = new FluentResource(messages);
    let bundle = new FluentBundle(locale);
    bundle.addResource(resource);
    yield bundle;
  }
}

interface AppLocalizationProviderProps {
  children: ReactNode;
  languages?: string[];
  prefix?: string;
}

let template: HTMLTemplateElement;
const jsdomParseMarkup = (str: string): Node[] => {
  if (!template) {
    template = document.createElement("template");
  }
  template.innerHTML = str;
  return Array.from(template.content.childNodes);
};

export function AppLocalizationProvider(
  { children, languages: initialLanguages, prefix = "/translations/" }:
    AppLocalizationProviderProps,
) {
  const [currentLocales, setCurrentLocales] = useState([DEFAULT_LOCALE]);

  const initL10n = () => {
    if (!("process" in globalThis)) {
      return new ReactLocalization([]);
    }
    const fetchedMessages = currentLocales.map((locale) =>
      readMessagesSync(locale, prefix)
    );

    // let fetchedMessages = currentLocales.map((locale) =>
    //   [locale, ftl[locale]] as [string, string]
    // );

    const bundles = lazilyParsedBundles(fetchedMessages);
    return new ReactLocalization(
      bundles,
      jsdomParseMarkup,
    );
  };

  const [l10n, setL10n] = useState<ReactLocalization>(initL10n());

  useEffect(() => {
    const updateL10n = async () => {
      let fetchedMessages = await Promise.all(
        currentLocales.map((locale) => fetchMessages(locale, prefix)),
      );
      // let fetchedMessages = currentLocales.map((locale) =>
      //   [locale, ftl[locale]] as [string, string]
      // );

      let bundles = lazilyParsedBundles(fetchedMessages);
      setL10n(
        new ReactLocalization(
          bundles,
          jsdomParseMarkup,
        ),
      );
    };

    updateL10n()
      .catch((error) =>
        console.log("Can't update translations with error", error)
      );
  }, [currentLocales]);

  useEffect(() => {
    const languages = "navigator" in globalThis
      ? navigator.languages
      : initialLanguages;
    changeLocales(languages as Array<string>);
  }, []);

  async function changeLocales(userLocales: Array<string>) {
    let currentLocales = negotiateLanguages(
      userLocales,
      Object.keys(AVAILABLE_LOCALES),
      { defaultLocale: DEFAULT_LOCALE },
    );

    setCurrentLocales(currentLocales);
  }

  return (
    <>
      <LocalizationProvider l10n={l10n}>
        {Children.only(children)}
      </LocalizationProvider>

      <hr />
      <select
        onChange={(event) => changeLocales([event.target.value])}
        value={currentLocales[0]}
      >
        {Object.entries(AVAILABLE_LOCALES).map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </>
  );
}
