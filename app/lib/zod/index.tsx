// import type { TypeOf, ZodType } from "zod/index.ts";
// import { jsonStringifyReplacer } from "./helpers/parseUtil.ts";
// import { Primitive } from "./helpers/typeAliases.ts";
// import { util, ZodParsedType } from "./helpers/util.ts";

import type { ZodErrorMap } from "zod";
import { ZodIssueCode, ZodParsedType } from "zod";

const util = {
  joinValues<T extends any[]>(
    array: T,
    separator = " | ",
  ): string {
    return array
      .map((val) => (typeof val === "string" ? `'${val}'` : val))
      .join(separator);
  },
  assertNever(_x: never): never {
    throw new Error();
  },
  jsonStringifyReplacer: (_: string, value: any): any => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  },
};

export const customErrorMap: ZodErrorMap = (
  issue,
  _ctx,
): { message: string } => {
  let message: string | null = null;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "is required";
      } else {
        message = `expected ${issue.expected} but got ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${
        JSON.stringify(
          issue.expected,
          util.jsonStringifyReplacer,
        )
      }`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${
        util.joinValues(
          issue.keys,
          ", ",
        )
      }`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${
        util.joinValues(
          issue.options,
        )
      }`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = issue.received
        ? `is not in the list of valid options`
        : `is required`;
      // message = issue.received
      //   ? `Invalid enum value. Expected ${
      //     util.joinValues(
      //       issue.options,
      //     )
      //   }, received '${issue.received}'`
      //   : `is required`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `is not a valid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("startsWith" in issue.validation) {
          message = `must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `is not a valid ${issue.validation}`;
      } else {
        message = "is invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array") {
        message = `Array must contain ${
          issue.inclusive ? `at least` : `more than`
        } ${issue.minimum} element(s)`;
      } else if (issue.type === "string") {
        if (issue.minimum === 1 && issue.inclusive) {
          message = `is required`;
        } else {
          message = `must contain ${
            issue.inclusive ? `at least` : `over`
          } ${issue.minimum} character(s)`;
        }
      } else if (issue.type === "number") {
        message = `must be greater than ${
          issue.inclusive ? `or equal to ` : ``
        }${issue.minimum}`;
      } else if (issue.type === "date") {
        message = `Date must be greater than ${
          issue.inclusive ? `or equal to ` : ``
        }${new Date(issue.minimum)}`;
      } else message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array") {
        message = `Array must contain ${
          issue.inclusive ? `at most` : `less than`
        } ${issue.maximum} element(s)`;
      } else if (issue.type === "string") {
        message = `String must contain ${
          issue.inclusive ? `at most` : `under`
        } ${issue.maximum} character(s)`;
      } else if (issue.type === "number") {
        message = `Number must be less than ${
          issue.inclusive ? `or equal to ` : ``
        }${issue.maximum}`;
      } else if (issue.type === "date") {
        message = `Date must be smaller than ${
          issue.inclusive ? `or equal to ` : ``
        }${new Date(issue.maximum)}`;
      } else message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }

  if (!message) return { message: _ctx.defaultError };
  return { message };
};
