import { ChangeEvent, useEffect, useState } from "react";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { ListOption } from "~/components/molecules/select";
import { Column } from "~/components/organisms/table";
import Form from "~/components/organisms/form";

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

export const groupColumns: Column[] = [
  {
    header: "ID",
    accessor: "id",
    numeral: true,
  },
  {
    header: "Group name",
    accessor: "name",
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
  {
    header: "Links",
    key: "links",
    details: false,
    getValue(group) {
      const link = `/admin/groups/${group.id}`;

      return (
        <Stack row>
          <Button prefix={<Icons.Show />} size="small" to={link}>View</Button>
          <Button
            prefix={<Icons.Edit />}
            size="small"
            variant="inline"
            to={`${link}/edit`}
          >
            Edit
          </Button>
          <Button
            prefix={<Icons.Delete />}
            size="small"
            color="error"
            variant="inline"
            to={`${link}/delete`}
          >
            Delete
          </Button>
        </Stack>
      );
    },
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

const set =
  (fn: (val: string | undefined) => void) =>
  (e: ChangeEvent<HTMLInputElement> | string | undefined) => {
    if (typeof e === "undefined") return fn(undefined);
    if (typeof e === "string") return fn(e);
    if (typeof e === "object") return fn(e.currentTarget.value);
  };

export const EditGroup = <Data extends {}>(
  { data, button = "Create Group", submitting = "Creating Group..." }: {
    data: ParsedData<Data>;
    button?: string;
    submitting?: string;
  },
) => {
  const [country, setCountry] = useState<string | undefined>(undefined);
  const [province, setProvince] = useState<string | undefined>(undefined);
  const [district, setDistrict] = useState<string | undefined>(undefined);
  const [sector, setSector] = useState<string | undefined>(undefined);
  const [cell, setCell] = useState<string | undefined>(undefined);

  const [provinces, setProvinces] = useState<string[] | undefined>(undefined);
  const [districts, setDistricts] = useState<string[] | undefined>(undefined);
  const [sectors, setSectors] = useState<string[] | undefined>(undefined);
  const [cells, setCells] = useState<string[] | undefined>(undefined);
  const [villages, setVillages] = useState<string[] | undefined>(undefined);

  useEffect(() => {
    setProvinces(
      country?.trim().toLowerCase() === "rwanda" ? getProvinces() : undefined,
    );
  }, [country]);

  useEffect(() => {
    setDistricts(getDistricts(province) ?? undefined);
  }, [province]);

  useEffect(() => {
    setSectors(getSectors(province, district) ?? undefined);
  }, [district]);

  useEffect(() => {
    setCells(getCells(province, district, sector) ?? undefined);
  }, [sector]);

  useEffect(() => {
    setVillages(getVillages(province, district, sector, cell) ?? undefined);
  }, [cell]);

  return (
    <>
      {data.hasErrors
        ? (
          <>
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
            name: "button-spacer",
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
                onChange: set((value) => {
                  setCountry(value);
                }),
              },
              {
                component: provinces ? "select" : "input",
                name: "province",
                label: "Province",
                required: true,
                options: getOptions(provinces),
                onChange: set(setProvince),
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
                component: districts ? "select" : "input",
                name: "district",
                label: "District",
                required: true,
                options: getOptions(districts),
                onChange: set(setDistrict),
              },
              {
                component: sectors ? "select" : "input",
                name: "sector",
                label: "Sector",
                required: true,
                options: getOptions(sectors),
                onChange: set(setSector),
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
                component: cells ? "select" : "input",
                name: "cell",
                label: "Cell",
                required: true,
                options: getOptions(cells),
                onChange: set(setCell),
              },
              {
                component: villages ? "select" : "input",
                name: "village",
                label: "Village",
                required: true,
                options: getOptions(villages),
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
    </>
  );
};
