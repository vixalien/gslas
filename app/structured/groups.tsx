import { ChangeEvent, useEffect, useMemo, useState } from "react";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { ListOption } from "~/components/molecules/select";
import { Column } from "~/components/organisms/table";
import Form, { FormSchemaItem } from "~/components/organisms/form";

import { ParsedData } from "~/lib/data";
import {
  getCells,
  getDistricts,
  getProvinces,
  getSectors,
  getVillages,
} from "~/lib/rwanda";
import { capitalize } from "written";
import Note from "~/components/molecules/note";
import { Link } from "@remix-run/react";

import { Tables } from "~/lib/supabase";
import { flushSync } from "react-dom";

export const groupColumns: Column[] = [
  {
    header: "ID",
    accessor: "id",
    numeral: true,
  },
  {
    header: "Group name",
    accessor: "name",
    format: (name, group) => {
      return (
        <Link
          className="text text-link"
          to={`/admin/groups/${group.id}`}
        >
          {name}
        </Link>
      );
    },
  },
  {
    header: "Phone",
    accessor: "phone",
  },
  {
    header: "Email",
    accessor: "email",
  },
  {
    header: "Province",
    accessor: "province",
  },
  {
    header: "Country",
    accessor: "country",
  },
  {
    header: "District",
    accessor: "district",
  },
  {
    header: "Sector",
    accessor: "sector",
  },
  {
    header: "Cell",
    accessor: "cell",
  },
  {
    header: "Village",
    accessor: "village",
  },
  {
    header: "Province",
    accessor: "province",
  },
  {
    header: "Registered At",
    accessor: "created_at",
    format: (date) => {
      return new Date(date as string).toLocaleDateString("en-US");
    },
    numeral: true,
  },
];

export const groupFields = [
  "id",
  "name",
  "district",
  "sector",
  "cell",
  "village",
  "province",
  "phone",
  "email",
  "created_at",
  "country",
  "terminated",
] as const;

const getOptions = (data?: string[]): ListOption[] | undefined => {
  if (!data) return undefined;
  return data.map((item) => {
    return {
      text: capitalize(item),
      value: item,
    };
  });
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
      data: ParsedData<Tables["group"]["Row"]>;
      button?: string;
      submitting?: string;
      editing?: boolean;
    },
) => {
  const [values, setValues] = useState(data.values);
  const [options, setOptions] = useState<ReturnType<typeof getAllData>>(
    {} as any,
  );

  // only run this when JavaScript is enabled
  useEffect(() => {
    setOptions(getAllData(data.values));
  }, []);

  const update =
    (prop: "country" | "province" | "district" | "sector" | "cell") =>
    (e: ChangeEvent<HTMLInputElement> | string | undefined) => {
      const value = typeof e === "string"
        ? e
        : typeof e === "object"
        ? e.currentTarget.value
        : undefined;
      const newValues = {
        ...values,
        [prop]: value,
      };
      const options = getAllData(newValues);
      flushSync(() => {
        setValues(newValues);
        setOptions(options);
      });
      console.log("values", newValues);
      console.log("options", options);
    };

  const editingSchema: FormSchemaItem[] = [
    {
      component: "toggle",
      label: "Deactivated",
      name: "terminated",
    },
  ];

  return (
    <>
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
            label: "Name",
            required: true,
            minLength: 4,
            maxLength: 100,
          },
          {
            component: "input",
            name: "email",
            label: "E-mail",
            required: true,
            type: "email",
          },
          {
            component: "input",
            name: "phone",
            label: "Phone number",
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
                label: "Country",
                required: true,
                datalist: ["Rwanda"],

                onChange: update("country"),
              },
              {
                component: options.provinces ? "select" : "input",
                name: "province",
                label: "Province",
                required: true,
                options: getOptions(options.provinces),
                onChange: update("province"),
              },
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
              {
                component: options.districts ? "select" : "input",
                name: "district",
                label: "District",
                required: true,
                options: getOptions(options.districts),
                onChange: update("district"),
              },
              {
                component: options.sectors ? "select" : "input",
                name: "sector",
                label: "Sector",
                required: true,
                options: getOptions(options.sectors),
                onChange: update("sector"),
              },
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
              {
                component: options.cells ? "select" : "input",
                name: "cell",
                label: "Cell",
                required: true,
                options: getOptions(options.cells),
                onChange: update("cell"),
              },
              {
                component: options.villages ? "select" : "input",
                name: "village",
                label: "Village",
                required: true,
                options: getOptions(options.villages),
              },
            ],
          },
          ...(editing ? editingSchema : []),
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
    </>
  );
};
