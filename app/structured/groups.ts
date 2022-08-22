import { Column } from "~/components/organisms/table";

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
    format: (data) => {
      return new Date(data as string).toLocaleDateString("en-US");
    },
    numeral: true,
  },
]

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
