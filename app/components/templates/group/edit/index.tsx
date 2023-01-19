import type { ChangeEvent, ChangeEventHandler } from "react";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { capitalize } from "written";

import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import type { ListOption } from "~/components/molecules/select";
import Card from "~/components/organisms/card";
import type { FormSchemaItem } from "~/components/organisms/form";
import Form from "~/components/organisms/form";
import type { ParsedData } from "~/lib/data";
import { useFluent } from "~/lib/l10n";
import {
  getCells,
  getDistricts,
  getProvinces,
  getSectors,
  getVillages,
} from "~/lib/rwanda";

import type { Group } from "../data";

const getOptions = (data?: string[]): ListOption[] | undefined => {
  if (!data) return undefined;
  return [
    {
      text: "Select...",
      value: "",
      disabled: true,
    },
    ...data.map((item) => {
      return {
        text: capitalize(item),
        value: item,
      };
    }),
  ];
};

const getAllData = (
  data2: {
    country?: string;
    province?: string;
    district?: string;
    sector?: string;
    cell?: string;
  },
) => {
  const { country, province, district, sector, cell } = data2;
  return {
    provinces: country?.trim().toLowerCase() === "rwanda"
      ? getProvinces()
      : undefined,
    districts: getDistricts(province) ?? undefined,
    sectors: getSectors(province, district) ?? undefined,
    cells: getCells(province, district, sector) ?? undefined,
    villages: getVillages(province, district, sector, cell) ?? undefined,
  };
};

export const EditGroup = (
  { data, button = "Create Group", submitting = "Creating Group...", editing }:
    {
      data: ParsedData<Group>;
      button?: string;
      submitting?: string;
      editing?: boolean;
    },
) => {
  const { _ } = useFluent();

  const [values, setValues] = useState({ country: "Rwanda", ...data.values });
  const [options, setOptions] = useState<ReturnType<typeof getAllData>>(
    getAllData({ country: "Rwanda" }),
  );

  // only run this when JavaScript is enabled
  useEffect(() => {
    setOptions(getAllData({ country: "Rwanda", ...data.values }));
  }, []);

  const update: (
    prop: "country" | "province" | "district" | "sector" | "cell" | "village",
  ) => ChangeEventHandler<HTMLSelectElement | HTMLInputElement> = (
    prop: "country" | "province" | "district" | "sector" | "cell" | "village",
  ) =>
  (e) => {
    const value = e.currentTarget.value ?? undefined;
    const newValues = {
      ...values,
      [prop]: value,
    };
    const options = getAllData(newValues);
    flushSync(() => {
      setValues(newValues);
      setOptions(options);
    });
  };

  const Option = (
    key: "province" | "district" | "sector" | "cell" | "village",
  ): FormSchemaItem => {
    const ownOptions = options[key + "s" as keyof typeof options];

    if (ownOptions) {
      const options = getOptions(ownOptions);

      return {
        component: "select",
        name: key,
        label: _(key),
        required: true,
        options,
        onChange: update(key),
        value: (values[key] && ownOptions.includes(values[key]!))
          ? values[key]
          : "",
        noDefault: true,
      };
    } else {
      return {
        component: "input",
        name: key,
        label: _(key),
        required: true,
      };
    }
  };

  return (
    <Card>
      {data.hasErrors
        ? (
          <>
            {console.log("invalid data", data.errors)}
            <Note type="error">
              {data.errorType === "validation"
                ? "The data you provided is invalid. Please double check and try again."
                : `An unexpected error occured: ${
                  (data.errors as any)?.message?.toString()
                } (Code: ${(data.errors as any)?.code})`}
            </Note>
            <Spacer />
          </>
        )
        : null}
      <Form
        data={data}
        method="post"
        schema={[
          {
            component: "input",
            name: "name",
            label: _("name"),
            required: true,
            minLength: 4,
            maxLength: 100,
          },
          {
            component: "input",
            name: "email",
            label: _("email"),
            type: "email",
          },
          {
            component: "input",
            name: "phone",
            label: _("phone"),
            required: true,
            type: "tel",
            min: 10,
          },
          {
            component: "spacer",
            name: "address-spacer",
            block: 0.5,
          },
          {
            component: "schema",
            name: "address-1",
            direction: {
              sm: "column",
              md: "row",
              lg: "row",
            },
            schema: [
              {
                component: "input",
                name: "country",
                label: _("country"),
                required: true,
                datalist: ["Rwanda"],
                defaultValue: "Rwanda",
                onChange: update("country"),
              },

              Option("province"),
            ],
          },
          {
            component: "schema",
            name: "address-2",
            direction: {
              sm: "column",
              md: "row",
              lg: "row",
            },
            schema: [
              Option("district"),

              Option("sector"),
            ],
          },
          {
            component: "schema",
            name: "address-3",
            direction: {
              sm: "column",
              md: "row",
              lg: "row",
            },
            schema: [
              Option("cell"),

              Option("village"),
            ],
          },
          {
            component: "spacer",
            name: "address-end-spacer",
            block: 0.5,
          },
          {
            component: "schema",
            name: "est-and-shareouts",
            direction: {
              sm: "column",
              md: "row",
              lg: "row",
            },
            schema: [
              {
                component: "input",
                name: "established",
                label: _("established-at"),
                type: "date",
                required: true,
              },
              {
                component: "input",
                name: "shareouts",
                label: _("shareouts"),
                type: "number",
                required: true,
                min: 0,
              },
            ],
          },
          {
            component: "schema",
            name: "payouts",
            direction: {
              sm: "column",
              md: "row",
              lg: "row",
            },
            schema: [
              {
                component: "input",
                name: "last_payout",
                label: _("last-payout-date"),
                type: "date",
                required: true,
              },
              {
                component: "input",
                name: "next_payout",
                label: _("next-payout-date"),
                type: "date",
                required: true,
              },
            ],
          },
          {
            component: "spacer",
            name: "button-spacer",
            block: 0.5,
          },
          {
            component: "button",
            type: "submit",
            name: "submit",
            children: button,
            submitting: submitting,
          },
        ]}
      >
        <Spacer block={0.5} />
      </Form>
    </Card>
  );
};
