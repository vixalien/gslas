import ms from "ms";

export type DateStyle = "full" | "long" | "medium" | "short";

interface PrettyDateOptions {
  dateStyle?: DateStyle;
  ms?: boolean;
  lang?: string;
  msLong?: boolean;
}

export const prettyDate = (
  date: Date,
  { dateStyle = "medium", ms: msEnabled = true, lang, msLong = false }:
    PrettyDateOptions = {},
) => {
  const diff = (new Date()).getTime() - date.getTime();
  const time = ms(diff, msLong ? { long: true } : undefined);
  const formatted = date.toLocaleDateString(lang ?? "en-US", { dateStyle });
  return `${formatted} ${
    (msEnabled == true)
      ? `(${time} ${diff > 0 ? "ago" : "in the future"})`
      : ""
  }`;
};
