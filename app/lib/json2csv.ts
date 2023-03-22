/// @ts-ignore no types
import { Parser } from "@json2csv/plainjs";
import _ from "lodash";

import { btoa } from "./util/base";

const parser = new Parser({});

export interface JSON2CSVOptions {
  fields?: string[];
  omit?: string[];
}

export function json2csv(data: any, options: JSON2CSVOptions = {}) {
  const normalized = (Array.isArray(data) ? data : [data]).map((d) => {
    let result = d;
    if (options.fields) result = _.pick(result, options.fields);
    if (options.omit) result = _.omit(result, options.omit);
    return result;
  });

  try {
    const csv = parser.parse(
      normalized,
    );
    return csv;
  } catch (err) {
    return null;
  }
}

export function csv_url(data: any, options?: JSON2CSVOptions) {
  const result = json2csv(data, options);

  if (result) {
    return "data:text/csv;base64," + btoa(result);
  } else {
    return null;
  }
}
