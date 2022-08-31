import { Link } from "@remix-run/react";
import { capitalize } from "written";

import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";
import Form, { FormSchemaItem } from "~/components/organisms/form";
import { Column } from "~/components/organisms/table";

import { ParsedData } from "~/lib/data";
import { prettyDate } from "~/lib/date";
import BooleanIndicator from "~/lib/reusables/boolean-indicator";

import { Tables } from "~/lib/supabase";

export const getMemberColumns = (showGroup: boolean) => {
  return [
    {
      header: "Names",
      accessor: "names",
      format: (name, member, details) => {
        if (details) return name;
        return (
          <Link
            className="text link-text"
            to={`/admin/members/${member.id}`}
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
      header: "ID Card No.",
      accessor: "idcard",
      format: (e) => e.toString(),
    },
    {
      header: "Gender",
      accessor: "gender",
      format: capitalize,
    },
    ...(showGroup
      ? [{
        header: "Group",
        accessor: "group",
        getValue(row: any) {
          return (
            <Link
              className="text link-text"
              to={`/admin/groups/${row.group!.id}`}
            >
              {row.group!.name}
            </Link>
          );
        },
      }]
      : []),

    {
      header: "Active",
      accessor: "active",
      format: BooleanIndicator(),
    },
    {
      header: "Registered At",
      accessor: "created_at",
      table: false,
      format: (d, _) => prettyDate(new Date(d), { msLong: true, ms: true }),
      numeral: true,
    },
    {
      header: "Deleted",
      accessor: "terminated",
      details: "present",
      table: false,
      format: BooleanIndicator(true),
    },
  ] as Column<OptMember<"id" | "name">>[];
};

export type RawMember = Tables["member"]["Row"];
export type Group = Tables["group"]["Row"];

export type Member<
  GroupProps extends keyof Group = "id" | "name" | "terminated",
> =
  & Omit<RawMember, "group">
  & {
    group: Pick<Group, GroupProps>;
  };

export type OptMember<
  GroupProps extends keyof Group = "id" | "name" | "terminated",
> =
  & Omit<RawMember, "group">
  & {
    group?: Pick<Group, GroupProps>;
  };

export const memberSelect =
  "id,names,phone,email,idcard,gender,active,terminated,group_id,created_at,group!group_id(name,id,terminated)";

export const EditMember = (
  {
    data,
    button = "Create Member",
    submitting = "Creating Member...",
    groups,
    editing = false,
  }: {
    data?: ParsedData<Member>;
    button?: string;
    submitting?: string;
    groups: Pick<Group, "id" | "name">[];
    editing?: boolean;
  },
) => {
  const ifEditingIs = (
    condition: boolean,
    data: FormSchemaItem[],
  ): FormSchemaItem[] => {
    if (!!editing === !!condition) {
      return data;
    } else {
      return [];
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
              label: "Names",
              required: true,
              minLength: 4,
              maxLength: 100,
            },
            ...ifEditingIs(false, [{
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
                label: "Enter your new password",
                autoComplete: "new-password",
                required: true,
                minLength: 8,
                maxLength: 100,
              }, {
                component: "input",
                type: "password",
                name: "password_confirmation",
                label: "Confirm new password",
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
              ],
            },
            {
              component: "schema",
              name: "details",
              direction: {
                sm: "column",
                md: "row",
                lg: "row",
              },
              schema: [
                {
                  component: "input",
                  name: "idcard",
                  label: "ID Card Number",
                  required: true,
                  type: "number",
                  maxLength: 16,
                  minLength: 16,
                },
                {
                  component: "switch",
                  name: "gender",
                  label: "Gender",
                  required: true,
                  type: "tel",
                  min: 10,
                  items: [
                    { name: "Male", value: "male" },
                    { name: "Female", value: "female" },
                    { name: "Other", value: "other" },
                  ],
                },
              ],
            },
            {
              component: "spacer",
              name: "end-spacer",
              block: 0.5,
            },
            {
              component: "select",
              name: "group_id",
              label: "Group",
              options: groups?.map((group) => {
                return { text: group.name, value: group.id.toString() };
              }) ?? [],
              required: true,
              defaultValue: data?.values.group_id?.toString(),
            },
            ...ifEditingIs(true, [
              {
                component: "toggle",
                label: "Active",
                name: "active",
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
              children: button,
              submitting: submitting,
            },
          ]}
        >
          <Spacer block={0.5} />
        </Form>
      </Card>
    </>
  );
};
