import { clone as lodashClone } from "lodash";

export const clone = (value: any) => {
  if (typeof structuredClone !== "undefined") {
    return structuredClone(value);
  } else {
    return lodashClone(value);
  }
};
