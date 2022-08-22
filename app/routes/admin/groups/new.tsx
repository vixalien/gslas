import { json, redirect } from "@remix-run/node";
import type { ActionFunction } from "@remix-run/node";
import { ChangeEvent, useEffect, useState } from "react";
import { capitalize, count } from "written";
import { z } from "zod";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Note from "~/components/molecules/note";
import CustomForm from "~/components/organisms/form";
import { ListOption } from "~/components/molecules/select";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import {
  getCells,
  getDistricts,
  getProvinces,
  getSectors,
  getVillages,
} from "~/lib/rwanda";
import { supabase, Tables } from "~/lib/supabase";
import { useTransition } from "@remix-run/react";
import { GroupPage } from "./$groupId";

type Group = Tables["group"]["Insert"];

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

export default function Login() {
  const parsedData = useParsedActionData<Group>();
  const transition = useTransition();

  const { errors, hasErrors, errorType } = parsedData;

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

  if (transition.submission) {
    return (
      <GroupPage group={Object.fromEntries(transition.submission.formData)} />
    );
  }

  return (
    <Stack column style={{ maxWidth: 600 }} align="stretch">
      <h1>New Group</h1>
      {hasErrors
        ? (
          <>
            <Note type="error">
              {errorType === "validation"
                ? "The data you provided is invalid. Please double check and try again."
                : `An unexpected error occured: ${
                  (errors as any)?.message?.toString()
                } (Code: ${(errors as any)?.code})`}
            </Note>
            <Spacer />
          </>
        )
        : null}
      <CustomForm
        data={parsedData}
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
          {
            component: "button",
            type: "submit",
            name: "submit",
            children: "Create Group",
            submitting: "Creating group...",
          },
        ]}
      >
        <Spacer block={0.5} />
      </CustomForm>
    </Stack>
  );
}

const groupSchema = z.object({
  name: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().min(1).email(),
  country: z.string().trim().min(1).transform(capitalize),
  province: z.string().trim().min(1).transform(capitalize),
  district: z.string().trim().min(1).transform(capitalize),
  sector: z.string().trim().min(1).transform(capitalize),
  cell: z.string().trim().min(1).transform(capitalize),
  village: z.string().trim().min(1).transform(capitalize),
});

export const action: ActionFunction = async ({ request }) => {
  const values = await getFormObject(request);

  try {
    const group = groupSchema.parse(values);
    const { data, error } = await supabase
      .from<Group>("group")
      .insert([group]);
    if (error) throw error;
    return redirect(`/admin/groups/${data[0].id!}`);
  } catch (errors) {
    return json({ errors: normalizeErrors<keyof Group>(errors), values });
  }
};
