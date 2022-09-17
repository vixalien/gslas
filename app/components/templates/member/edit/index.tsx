import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";
import type { FormSchemaItem } from "~/components/organisms/form";
import Form from "~/components/organisms/form";
import type { ParsedData } from "~/lib/data";
import type { Group, MemberWithGroup } from "../data";

export const EditMember = (
  {
    data,
    button = "Create Member",
    submitting = "Creating Member...",
    groups,
    editing = false,
    profile = false,
    password = false,
  }: {
    data?: ParsedData<MemberWithGroup>;
    button?: string;
    submitting?: string;
    groups?: Pick<Group, "id" | "name">[];
    editing?: boolean;
    profile?: boolean;
    password?: boolean;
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
            ...ifCondition(!!groups, [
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
            ]),
            ...ifCondition(editing === true && profile === false, [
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
            ...ifCondition(profile === true, [
              {
                component: "button",
                type: "button",
                name: "change-password",
                children: "Change Password",
                to: "/member/account/change-password",
                variant: "inline",
              },
            ]),
          ]}
        >
          <Spacer block={0.5} />
        </Form>
      </Card>
    </>
  );
};

export * from "./change-password";
