import { Children, ReactNode, useEffect, useMemo, useState } from "react";
import fs from "fs";
import { join } from "path";

import { negotiateLanguages } from "@fluent/langneg";
import { FluentBundle, FluentResource } from "@fluent/bundle";
import {
  LocalizationProvider,
  Localized,
  ReactLocalization,
  useLocalization,
} from "@fluent/react";

export const useFluent = () => {
  const { l10n } = useLocalization();

  return {
    _: l10n.getString,
    l10n,
  };
};

export const T = Localized;

class LocalizationHelper extends EventTarget {
  ftl: Record<string, string> = {
    en: "en.ftl",
    rw: "rw.ftl",
    fr: "fr.ftl",
  };

  AVAILABLE_LOCALES = {
    en: "English",
    rw: "Kinyarwanda",
    fr: "French",
  };

  DEFAULT_LOCALE: string;

  l10n: ReactLocalization;

  update_count = 0;

  constructor(
    public currentLocales = ["en"],
    public prefix = "/translations/",
  ) {
    super();
    this.DEFAULT_LOCALE = currentLocales[0];
    this.l10n = this.init();
  }

  setLocales(locales: string[]) {
    this.currentLocales = locales;
  }

  init = () => {
    if (!("process" in globalThis)) {
      return new ReactLocalization([]);
    }
    const fetchedMessages = this.currentLocales.map((locale) =>
      this._readMessagesSync(locale)
    );

    // let fetchedMessages = currentLocales.map((locale) =>
    //   [locale, ftl[locale]] as [string, string]
    // );

    const bundles = this._lazilyParsedBundles(fetchedMessages);
    this.l10n = new ReactLocalization(
      bundles,
      this._jsdomParseMarkup,
    );
    this._event("init");
    this._event();
    return this.l10n;
  };

  _event(eventName = "update") {
    this.update_count++;
    this.dispatchEvent(
      new Event(eventName),
    );
  }

  update = async () => {
    const fetchedMessages = await Promise.all(
      this.currentLocales
        .map((locale) => this._fetchMessages(locale)),
    )
      .then((data) => data.filter(([_, message]) => !!message)) as [
        string,
        string,
      ][];
    // let fetchedMessages = currentLocales.map((locale) =>
    //   [locale, ftl[locale]] as [string, string]
    // );

    let bundles = this._lazilyParsedBundles(fetchedMessages);
    this.l10n = new ReactLocalization(
      bundles,
      this._jsdomParseMarkup,
    );
    this._event();
    return this.l10n;
  };

  *_lazilyParsedBundles(fetchedMessages: Array<[string, string]>) {
    for (let [locale, messages] of fetchedMessages) {
      let resource = new FluentResource(messages);
      let bundle = new FluentBundle(locale);
      bundle.addResource(resource);
      yield bundle;
    }
  }

  _readMessagesSync(locale: string): [string, string] {
    const messages = fs.readFileSync(
      join(process.cwd(), "public", this.prefix, this.ftl[locale]),
    )
      .toString();
    return [locale, messages];
  }

  _messagesCache = new Map<string, string>();

  async _fetchMessages(locale: string): Promise<[string, string | undefined]> {
    if (!this.ftl[locale]) return [locale, undefined];
    const url = new URL(this.prefix + this.ftl[locale], location.origin);
    if (this._messagesCache.has(url.href)) {
      return [locale, this._messagesCache.get(url.href)];
    }
    const response = await fetch(url);
    const messages = await response.text();
    this._messagesCache.set(url.href, messages);
    return [locale, messages];
  }

  _template?: HTMLTemplateElement;

  _jsdomParseMarkup(str: string): Node[] {
    if (!this._template) {
      this._template = document.createElement("template");
    }
    this._template.innerHTML = str;
    return Array.from(this._template.content.childNodes);
  }
}

// const ftl: Record<string, URL> = {
//   "en-US": new URL("../public/en-US.ftl", import.meta.url),
//   pl: new URL("../public/pl.ftl", import.meta.url),
// };

interface AppLocalizationProviderProps {
  children: ReactNode;
  languages?: string[];
  prefix?: string;
}

export const l10nHelper = new LocalizationHelper();

export const l10n = l10nHelper.l10n;

export function AppLocalizationProvider(
  { children, languages: initialLanguages, prefix = "/translations/" }:
    AppLocalizationProviderProps,
) {
  const [count, setUpdateCount] = useState(l10nHelper.update_count);

  l10nHelper.addEventListener("update", () => {
    setUpdateCount(l10nHelper.update_count);
  });

  const helper = useMemo(() => {
    return l10nHelper;
  }, [count]);

  const l10n = useMemo(() => {
    return helper.l10n;
  }, [helper.update_count]);

  useEffect(() => {
    const languages = "navigator" in globalThis
      ? navigator.languages
      : initialLanguages;
    changeLocales(languages as Array<string>);
  }, [initialLanguages]);

  useEffect(() => {
    helper.prefix = prefix;
  }, [prefix]);

  async function changeLocales(userLocales: Array<string>) {
    let currentLocales = negotiateLanguages(
      userLocales,
      Object.keys(helper.AVAILABLE_LOCALES),
      { defaultLocale: helper.DEFAULT_LOCALE },
    );

    helper.setLocales(currentLocales);
    helper.update()
      .catch((error) =>
        console.log("Can't update translations with error", error)
      );
  }

  return (
    <>
      <LocalizationProvider l10n={l10n}>
        {Children.only(children)}
      </LocalizationProvider>

      <hr />
      <select
        onChange={(event) => changeLocales([event.target.value])}
        value={helper.currentLocales[0]}
      >
        {Object.entries(helper.AVAILABLE_LOCALES).map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </>
  );
}
