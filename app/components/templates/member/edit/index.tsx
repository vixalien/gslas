import { ChangeEventHandler, ReactNode, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { capitalize } from "written";

import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import { ListOption } from "~/components/molecules/select";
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
import type { Group, MemberWithGroup } from "../data";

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

export const EditMember = (
  {
    data,
    button,
    submitting,
    groups,
    editing = false,
    profile = false,
    password = false,
    leader = false,
    supervisor = false,
  }: {
    data?: ParsedData<MemberWithGroup>;
    button?: string;
    submitting?: string;
    groups?: Pick<Group, "id" | "name" | "province">[];
    editing?: boolean;
    profile?: boolean;
    password?: boolean;
    leader?: boolean;
    supervisor?: boolean;
  },
) => {
  const ifCondition = (
    condition: boolean,
    data: FormSchemaItem[],
  ): FormSchemaItem[] => {
    if (condition) {
      return data;
    } else {
      return [];
    }
  };

  const { _ } = useFluent();

  // groups must be grouped into relevant provinces
  // groups must be sorted alphabetically

  const grouped = groups?.reduce((acc, group) => {
    if (acc[group.province]) {
      acc[group.province].push(group);
    } else {
      acc[group.province] = [group];
    }
    return acc;
  }, {} as { [key: string]: Pick<Group, "id" | "name">[] });

  const provinces = groups?.reduce((acc, group) => {
    if (group.province) {
      if (acc[group.province]) {
        acc[group.province].push(group);
      } else {
        acc[group.province] = [group];
      }
    }
    return acc;
  }, {} as { [key: string]: Pick<Group, "id" | "name">[] });

  // sort
  for (const province in provinces) {
    provinces[province].sort((a, b) => {
      return a.name.localeCompare(b.name);
    });
  }

  const [values, setValues] = useState({
    country: "Rwanda",
    ...(data?.values || {}),
  });
  const [options, setOptions] = useState<ReturnType<typeof getAllData>>(
    getAllData({ country: "Rwanda" }),
  );

  // only run this when JavaScript is enabled
  useEffect(() => {
    setOptions(getAllData({ country: "Rwanda", ...(data?.values) }));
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
    <>
      {data?.hasErrors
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
            <Spacer block={0.5} />
          </>
        )
        : null}
      <Card>
        <Form
          data={data}
          method="post"
          schema={[
            {
              component: "input",
              name: "names",
              label: _("names"),
              required: true,
              minLength: 4,
              maxLength: 100,
            },
            ...ifCondition(password === true, [{
              component: "schema",
              name: "password_group",
              direction: {
                sm: "column",
                md: "row",
                lg: "row",
              },
              schema: [{
                component: "input",
                type: "password",
                name: "password",
                label: _("enter-new-password"),
                autoComplete: "new-password",
                required: true,
                minLength: 8,
                maxLength: 100,
              }, {
                component: "input",
                type: "password",
                name: "password_confirmation",
                label: _("confirm-password"),
                autoComplete: "new-password",
                required: true,
                minLength: 8,
                maxLength: 100,
              }],
            }]),
            {
              component: "spacer",
              name: "contacts-spacer",
              block: 0.5,
            },
            {
              component: "schema",
              name: "contacts",
              direction: {
                sm: "column",
                md: "row",
                lg: "row",
              },
              schema: [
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
              ],
            },
            {
              component: "switch",
              name: "gender",
              label: _("gender"),
              required: true,
              type: "tel",
              min: 10,
              items: [
                { name: _("male"), value: "male" },
                { name: _("female"), value: "female" },
                { name: _("other"), value: "other" },
              ],
            },
            ...ifCondition(!!groups, [
              {
                component: "spacer",
                name: "end-spacer",
                block: 0.5,
              },
              {
                component: "select",
                name: "group_id",
                label: _("group"),
                groups: Object.entries(provinces || {}).map(
                  ([province, groups]) => {
                    return {
                      title: province,
                      options: groups.map((group) => {
                        return {
                          text: group.name,
                          value: group.id.toString(),
                        };
                      }),
                    };
                  },
                ).sort((a, b) => {
                  return a.title.localeCompare(b.title);
                }),
                required: true,
                defaultValue: data?.values.group_id?.toString(),
              },
            ]),
            {
              component: "input",
              name: "joined",
              label: _("joined"),
              type: "date",
              required: true,
            },
            {
              component: "spacer",
              name: "breathe-spacer",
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
              name: "address-spacer",
              block: 0.5,
            },

            ...ifCondition(
              (editing === true && profile === false) || (supervisor === true),
              [
                {
                  component: "toggle",
                  label: _("active"),
                  name: "active",
                },
              ],
            ),

            ...ifCondition(leader === true || supervisor === true, [
              {
                component: "toggle",
                label: _("group-leader"),
                name: "leader",
              },
            ]),
            {
              component: "spacer",
              name: "button-spacer",
              block: 0.5,
            },
            {
              component: "button",
              type: "submit",
              name: "submit",
              children: button || _("create-member") as ReactNode,
              submitting: submitting || _("submitting-member"),
              to: undefined,
            },
            ...ifCondition(
              (profile === true) || (supervisor === true) || (leader == true),
              [
                {
                  component: "button",
                  type: "button",
                  name: "change-password",
                  children: _("change-password"),
                  to: leader
                    ? `/leader/members/${data?.values.id!}/change-password`
                    : supervisor
                    ? `/supervisor/members/${data?.values.id!}/change-password`
                    : "/member/account/change-password",
                  variant: "inline",
                },
              ],
            ),
          ]}
        >
          <Spacer block={0.5} />
        </Form>
      </Card>
    </>
  );
};

export * from "./change-password";
