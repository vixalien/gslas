import { useActionData, useLoaderData } from "@remix-run/react";
import type { ZodIssue } from "zod";
import { ZodError } from "zod";

export interface ValidationError<T extends string | number | symbol = string> {
  type: "validation";
  name: "Invalid";
  errors: Record<T, ZodIssue>;
}

export const normalizeErrors = <T extends string = string>(errors: unknown) => {
  if (errors instanceof ZodError) {
    return {
      type: "validation",
      name: "Invalid",
      errors: Object.fromEntries(
        errors.issues.map((error) => [error.path[0], error]),
      ),
    } as ValidationError<T>;
  } else {
    return {
      type: "unknown",
      name: (errors as any)?.message ?? "Unknown Error",
      errors: {
        message: (errors as any)?.message ?? "Unknown Error",
        errors,
      },
    };
  }
};

export const getFormData = async (
  data: FormData | Request | Promise<FormData>,
) => {
  const formData = await ((data instanceof Request) ? data.formData() : data);

  return formData;
};

export const getFormObject = async (
  params: Parameters<typeof getFormData>[0],
) => {
  const formData = await getFormData(params);
  const obj = {} as Record<string, string | string[] | File>;

  formData.forEach((value, key) => {
    const val = obj[key];
    if (value instanceof File) {
      obj[key] = value;
    } else if (Array.isArray(val)) {
      obj[key] = [...val, value];
    } else {
      if (val instanceof File) {
        obj[key] = value;
      } else if (val) {
        obj[key] = [val, value];
      } else {
        obj[key] = value;
      }
    }
  });

  return obj;
};

export type Error<D extends string | number | symbol> = ValidationError<D> | {
  type: "unknown";
  errors: unknown;
};

export type ResponseData<Data extends Record<string, unknown>> = {
  values?: Data;
  errors?: Error<keyof Data>;
} | undefined;

export type ParsedData<Data extends {}, Raw extends {} = {}> =
  & ({ hasValues: boolean; values: Partial<Data>; raw: Raw })
  & (
    (
      | {
        hasErrors: true;
        errorType: "validation";
        errors: Record<keyof Data, ZodIssue | undefined>;
      }
      | { hasErrors: false; errorType: undefined; errors: null }
      | {
        hasErrors: true;
        errorType: "unknown";
        errors: unknown;
      }
    )
  );

export const parseData = <Data extends {}, Raw extends {} = {}>(
  data: ResponseData<Data>,
) => {
  return {
    errors: data?.errors?.errors,
    values: data?.values || {} as Partial<Data>,
    hasValues: !!data?.values,
    hasErrors: !!data?.errors,
    errorType: data?.errors?.type,
    raw: data as Raw,
  } as ParsedData<Data, Raw>;
};

export const useParsedActionData = <Data extends {}, Raw extends {} = {}>() => {
  const actionData = useActionData<ResponseData<Data>>() as ResponseData<Data>;

  return parseData<Data, Raw>(actionData);
};

export const useParsedLoaderData = <Data extends {}, Raw extends {} = {}>() => {
  const actionData = useLoaderData<ResponseData<Data>>() as ResponseData<Data>;

  return parseData<Data, Raw>(actionData);
};
