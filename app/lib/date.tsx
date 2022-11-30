import dayjs from "dayjs";
import { capitalize } from "lodash";
import ms from "ms";

// load dayjs plugins
dayjs.extend(require("dayjs/plugin/relativeTime"));
dayjs.extend(require("dayjs/plugin/advancedFormat"));
dayjs.extend(require("dayjs/plugin/localizedFormat"));

export type DateTimeStyle = "full" | "long" | "medium" | "short";

export interface PrettyDateOptions {
  dateStyle?: DateTimeStyle;
  timeStyle?: DateTimeStyle;
  ms?: boolean;
  lang?: string;
  msLong?: boolean;
  locale?: string;
}

export const _prettyDateTo = (
  method: "toLocaleDateString" | "toLocaleTimeString" | "toLocaleString",
  date: Date,
  {
    dateStyle = "medium",
    timeStyle = "medium",
    ms: msEnabled = true,
    lang = userLocale(),
    msLong = false,
  }: PrettyDateOptions = {},
) => {
  const diff = (new Date()).getTime() - date.getTime();
  const time = ms(Math.abs(diff), msLong ? { long: true } : undefined);
  const formatted = date[method](lang, {
    dateStyle: method === "toLocaleTimeString" ? undefined : dateStyle,
    timeStyle: method === "toLocaleDateString" ? undefined : timeStyle,
  });
  return `${formatted} ${
    (msEnabled == true) ? `(${time} ${diff > 0 ? "ago" : "in the future"})` : ""
  }`;
};

export const prettyDate = (
  date: Date,
  options?: PrettyDateOptions,
) => {
  return dayjs(date)
    .locale(options?.locale || userLocale())
    .format("L");
  return _prettyDateTo("toLocaleDateString", date, options);
};

export const prettyTime = (
  date: Date,
  options?: PrettyDateOptions,
) => {
  return dayjs(date)
    .locale(options?.locale || userLocale())
    .format("LT");
  return _prettyDateTo("toLocaleTimeString", date, options);
};

export const prettyDateTime = (
  date: Date,
  options?: PrettyDateOptions,
) => {
  return dayjs(date)
    .locale(options?.locale || userLocale())
    .format("L LT");
  return _prettyDateTo("toLocaleString", date, {});
};

export const getMonthName = (date: Date, lang = userLocale()) => {
  return capitalize(date.toLocaleString(lang, { month: "long" }));
};

const userLocale = () => {
  if (typeof Intl !== "undefined") {
    return Intl.DateTimeFormat().resolvedOptions().locale;
  }
  if (typeof navigator !== "undefined") {
    return navigator.language;
  }
  return "en-US";
};
