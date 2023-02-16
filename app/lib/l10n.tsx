import { ReactNode, useEffect, useMemo, useState } from "react";
import fs from "fs";
import { join } from "path";

import { negotiateLanguages } from "@fluent/langneg";
import { FluentBundle, FluentResource, FluentVariable } from "@fluent/bundle";
import {
  LocalizationProvider,
  Localized,
  ReactLocalization,
  useLocalization,
} from "@fluent/react";
import { mapBundleSync } from "@fluent/sequence";

export const useLocale = () => {
  const [_count, setUpdateCount] = useState(l10nHelper.update_count);

  l10nHelper.addEventListener("update", () => {
    setUpdateCount(l10nHelper.update_count);
  });

  return l10nHelper.currentLocales[0];
};

export const useFluent = () => {
  const { l10n } = useLocalization();

  return {
    _: l10n.getString.bind(l10n),
    l10n,
  };
};

export const T = Localized;

export const LOCALE_KEY_NAME = "l10n-locales";

class LocalizationHelper extends EventTarget {
  ftl: Record<string, string> = {
    en: "en.ftl",
    rw: "rw.ftl",
    //  fr: "fr.ftl",
  };

  AVAILABLE_LOCALES = {
    en: "English",
    rw: "Ikinyarwanda",
    //   fr: "Français",
  };

  paths = [
    // "deposits",
    // "members",
    // "supervisors",
    "loans",
    "contributions",
    "dashboard",
    // "session",
    "account",
    "general",
    "group",
  ] as const;

  DEFAULT_LOCALE: string;

  l10n: ReactLocalization;

  update_count = 0;

  bundles!: Iterable<FluentBundle>;

  constructor(
    public currentLocales = ["en"],
    public prefix = "/translations/",
    public initialMessages?: [string, string][],
  ) {
    super();
    this.DEFAULT_LOCALE = "en";
    this.l10n = this.init();
    const stored = this._getStoredLocales();
    if (stored) this.changeLocales(stored);
  }

  setLocales(locales: string[]) {
    this.currentLocales = locales;
    this._storeLocales(locales);
  }

  _storeLocales(locales: string[]) {
    if ("window" in globalThis) {
      this.localStorageHelper.set(locales);
      this.cookieHelper.set(locales);
    }
  }

  _getStoredLocales() {
    if ("window" in globalThis) {
      const storedLocales = this.localStorageHelper.get();
      if (storedLocales) {
        return storedLocales;
      }
      const cookieLocales = this.cookieHelper.get();
      if (cookieLocales) {
        return cookieLocales;
      }
    }
    return null;
  }

  _generateLocalization(messages: [string, string][]) {
    this.bundles = [...this._lazilyParsedBundles(messages)];
    return new ReactLocalization(
      this.bundles,
      this._jsdomParseMarkup,
    );
  }

  _setLocalizationFromMessages(messages: [string, string][]) {
    this.l10n = this._generateLocalization(messages);
    this._event("update");
    return this.l10n;
  }

  formatMessage(
    id: string,
    args: Record<string, FluentVariable> = {},
    throwErrors = false,
  ) {
    const ctx = mapBundleSync(this.bundles, id);

    if (ctx === null) {
      return id;
    }

    let msg = ctx.getMessage(id);
    if (msg?.value) {
      let error = null;
      const value = ctx.formatPattern(msg.value, args, error);
      if (error && throwErrors) {
        throw error;
      } else {
        return value;
      }
    } else {
      return id;
    }
  }

  init = () => {
    if (!("process" in globalThis)) {
      if (this.initialMessages) {
        return this._setLocalizationFromMessages(this.initialMessages);
      } else {
        return new ReactLocalization([]);
      }
    }
    const fetchedMessages = this.currentLocales.map((locale) =>
      this._readMessagesSync(locale)
    )
      .filter((m): m is [string, string][] => !!m)
      .flat()
      .filter(([_, message]) => !!message);

    this.l10n = this._generateLocalization(fetchedMessages);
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
      .then((data) =>
        data
          .flat()
          .filter(([_, message]) => !!message)
      ) as [
        string,
        string,
      ][];
    // let fetchedMessages = currentLocales.map((locale) =>
    //   [locale, ftl[locale]] as [string, string]
    // );

    this.l10n = this._generateLocalization(fetchedMessages);
    this._event();
    return this.l10n;
  };

  *_lazilyParsedBundles(fetchedMessages: Array<[string, string]>) {
    for (let [locale, messages] of fetchedMessages) {
      const resource = new FluentResource(messages);
      const bundle = new FluentBundle(locale);
      bundle.addResource(resource);
      yield bundle;
    }
  }

  _readMessagesSync(locale: string): [string, string][] | undefined {
    if (!this.ftl[locale]) return undefined;

    return this.paths.map((path) => {
      const resource_path = join(
        process.cwd(),
        "public",
        this.prefix,
        path,
        this.ftl[locale],
      );
      const exists = fs.existsSync(resource_path);

      const messages = exists
        ? fs.readFileSync(
          join(resource_path),
        ).toString()
        : "";
      return [locale, messages];
    });
  }

  _messagesCache = new Map<string, string>();

  async _fetchMessages(
    locale: string,
  ): Promise<[string, string | undefined][]> {
    if (!this.ftl[locale]) return [[locale, undefined]];
    return Promise.all(this.paths.map(async (path) => {
      const url = new URL(
        this.prefix + path + "/" + this.ftl[locale],
        location.origin,
      );

      if (this._messagesCache.has(url.href)) {
        return [locale, this._messagesCache.get(url.href)];
      }
      const response = await fetch(url);
      if (!response.ok) {
        if (response.status === 404) {
          this._messagesCache.set(url.href, "");
        }
        return [locale, undefined];
      }
      const messages = await response.text();
      this._messagesCache.set(url.href, messages);
      return [locale, messages];
    }));
  }

  _template?: HTMLTemplateElement;

  _jsdomParseMarkup(str: string): Node[] {
    if (!this._template) {
      this._template = document.createElement("template");
    }
    this._template.innerHTML = str;
    return Array.from(this._template.content.childNodes);
  }

  localStorageHelper = {
    get: () => localStorage.getItem(LOCALE_KEY_NAME)?.split(","),
    set: (locales: string[]) =>
      localStorage.setItem(LOCALE_KEY_NAME, locales.join(",")),
  };

  cookieHelper = {
    get: () => {
      return document.cookie
        .split(";")
        .find((c) => c.trim().startsWith(LOCALE_KEY_NAME))
        ?.split("=")[1]?.split(",");
    },
    set: (locales: string[]) => {
      document.cookie = `${LOCALE_KEY_NAME}=${
        locales.join(
          ",",
        )
      };path=/;max-age=31536000;SameSite=Lax`;
    },
  };

  changeLocales(userLocales: Array<string>) {
    const currentLocales = negotiateLanguages(
      userLocales,
      Object.keys(this.AVAILABLE_LOCALES),
      { defaultLocale: this.DEFAULT_LOCALE },
    );

    this.setLocales(currentLocales);
    this.update()
      .catch((error) =>
        console.log("Can't update translations with error", error)
      );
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
  messages?: [string, string][];
}

export let l10nHelper = new LocalizationHelper();

export let l10n = l10nHelper.l10n;

export let _t = l10nHelper.formatMessage.bind(l10nHelper);

export function AppLocalizationProvider(
  {
    children,
    languages: initialLanguages,
    prefix = "/translations/",
    messages,
  }: AppLocalizationProviderProps,
) {
  const [count, setUpdateCount] = useState(l10nHelper.update_count);
  const [reset, setReset] = useState(false);

  useEffect(() => {
    l10nHelper.addEventListener("update", () => {
      setUpdateCount(l10nHelper.update_count);
    });
  }, []);

  const helper = useMemo(() => {
    const languages = initialLanguages
      ? initialLanguages
      : "navigator" in globalThis
      ? navigator.languages
      : [];

    let currentLocales = negotiateLanguages(
      languages,
      Object.keys(l10nHelper.AVAILABLE_LOCALES),
      { defaultLocale: l10nHelper.DEFAULT_LOCALE },
    );

    if (!reset) {
      l10nHelper = new LocalizationHelper(currentLocales, prefix, messages);
      l10n = l10nHelper.l10n;
      // _t = l10nHelper.formatMessage.bind(l10nHelper);
      setReset(true);
    }
    return l10nHelper;
  }, [count]);

  const _l10n = useMemo(() => {
    return helper.l10n;
  }, [helper.update_count]);

  return (
    <>
      <LocalizationProvider l10n={_l10n}>
        <>{children}</>
      </LocalizationProvider>
    </>
  );
}
