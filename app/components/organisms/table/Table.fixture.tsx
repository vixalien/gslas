import ms from "ms";
import { useCallback, useMemo, useState } from "react";
import Container from "~/components/atoms/container";
import Spacer from "~/components/atoms/spacer";
import Button from "~/components/molecules/button";
import { SearchInput } from "~/components/molecules/input";
import Select from "~/components/molecules/select";
import Switch from "~/components/molecules/switch";
import Table, { Column, HeaderActions, Row, RowActions } from ".";
import * as Menu from "../menu";

const headerActions: HeaderActions = (rows, _allRows, arrowProps) => {
  if (rows.length === 0) return;
  return (
    <Menu.Menu arrow={arrowProps}>
      <Menu.Item>
        Delete All ({rows.length})
      </Menu.Item>
    </Menu.Menu>
  );
};
const rowActions: RowActions = (row: Row, arrowProps) => {
  if (row.first === "Dorothy") return;
  return (
    <Menu.Menu arrow={arrowProps}>
      <Menu.Item>Delete {row.name}</Menu.Item>
    </Menu.Menu>
  );
};

const columns: Column[] = [
  {
    header: "First Name",
    accessor: "first",
  },
  {
    header: "Last Name",
    accessor: "last",
  },
  {
    header: "Email",
    accessor: "email",
  },
];

const data: Row[] = [
  {
    first: "John",
    last: "Doe",
    email: "john@doe.com",
  },
  {
    first: "Dorothy",
    last: "Boe",
    email: "dorothy@boe.com",
  },
  {
    first: "Baby",
    last: "Moe",
    email: "baby@moe.com",
  },
];

const expandableColumns: Column[] = [
  {
    header: "Item",
    accessor: "item",
    expandable: true,
    fixedWidth: 300,
  },
  {
    header: "Count",
    accessor: "count",
    numeral: true,
  },
  {
    header: "Unit Price",
    accessor: "unit",
    numeral: true,
  },
  {
    header: "Price",
    accessor: "price",
    numeral: true,
  },
];

const expandableRows: Row[] = [
  {
    item: "Preview Deployment Suffix",
    count: 2,
    unit: 500,
    price: 130,
  },
  {
    item: "Additional Items",
    subRows: [
      {
        item: "Password Protection",
        count: 1,
        unit: 100,
        price: 120,
        disableSelection: true,
      },
      {
        item: "Team Seats",
        count: 5,
        unit: 20,
        price: 110,
      },
    ],
  },
  {
    item: "More Details",
    subRows: [
      {
        item: "Full width column text can go here.",
      },
    ],
  },
];

export default {
  Default: (
    <Container>
      <Table
        columns={columns}
        rows={data}
      />
    </Container>
  ),

  Placeholder: (
    <Container>
      <Table
        columns={columns}
        defaultRows={data.length}
        placeholder
      />
    </Container>
  ),

  Empty: (
    <Container>
      <Container>
        <Table
          columns={columns}
          defaultRows={data.length}
        />
      </Container>

      <Container>
        <Table
          columns={columns}
          defaultRows={data.length}
          empty={"This seems to be empty"}
        />
      </Container>
    </Container>
  ),

  Align: (
    <Container>
      <Container>
        <Table
          columns={[
            {
              header: "First Name",
              accessor: "first",
            },
            {
              header: "Last Name",
              accessor: "last",
            },
            {
              header: "Email",
              accessor: "email",
              numeral: true,
            },
          ]}
          rows={data}
        />
      </Container>

      <Container>
        <Table
          columns={[
            {
              header: "First Name",
              accessor: "first",
            },
            {
              header: "Last Name",
              accessor: "last",
              align: "center",
            },
            {
              header: "Email",
              accessor: "email",
              align: "right",
            },
          ]}
          rows={data}
        />
      </Container>
    </Container>
  ),

  Overflow: (
    <Container>
      <Container>
        <Table
          columns={columns}
          rows={data}
          overflow={false}
        />
      </Container>

      <Container>
        <Table
          columns={columns}
          rows={data}
          overflow={600}
        />
      </Container>
    </Container>
  ),

  "Column Class": (
    <Container>
      <Table
        columns={[
          {
            header: "First Name",
            accessor: "first",
          },
          {
            header: "Last Name",
            accessor: "last",
          },
          {
            header: "Email",
            accessor: "email",
            columnClassName: "red",
          },
        ]}
        rows={data}
      />
      <style>{`.red {color: red;}`}</style>
    </Container>
  ),

  Fixed: (
    <Container>
      <Table
        columns={columns}
        rows={data}
        fixed
      />
    </Container>
  ),

  "Fixed Column Width": (
    <Container>
      <Table
        columns={[
          {
            header: "First Name",
            accessor: "first",
            fixedWidth: 50,
          },
          {
            header: "Last Name",
            accessor: "last",
            fixedWidth: 100,
          },
          {
            header: "Email",
            accessor: "email",
            fixedWidth: 200,
          },
        ]}
        rows={data}
        fixed
      />
    </Container>
  ),

  "Long Columns & Fixed": (
    <Container>
      <Table
        columns={[
          {
            header: "Language",
            accessor: "lang",
          },
          {
            header: "First Sample",
            accessor: "first",
          },
          {
            header: "Second Sample",
            accessor: "second",
          },
          {
            header: "Third Sample",
            accessor: "third",
          },
        ]}
        rows={[
          {
            lang: "English",
            first:
              "One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty",
            second: "The quick brown fox jumps over the lazy dog.",
            third:
              "Waltz, bad nymph, for quick jigs vex (pangram: not one-to-one translation)",
          },
          {
            lang: "French",
            first:
              "Un Deux Trois Quatre Cinq Six Sept Huit Neuf Dix Onze Treize Quatorze Quinze Seize Dix-sept Dix-neuf Dix-neuf Vingt",
            second: "Le renard brun rapide saute par-dessus le chien paresseux",
            third:
              "Portez ce vieux whisky au juge blond qui fume (pangramme: pas une traduction univoque)",
          },
          {
            lang: "Spanish",
            first:
              "Uno Dos Tres Cuatro Cinco Seis Siete Ocho Nueve Diez Once Doce Trece Catorce Quince Dieciséis Diecisiete Dieciocho Diecinueve Veinte",
            second: "El rápido zorro marrón salta sobre el perro perezoso.",
            third:
              "Whisky bueno: ¡excitad mi frágil pequeña vejez! (pangrama: no traducción uno a uno)",
          },
        ]}
        fixed
      />
    </Container>
  ),

  "No Header": (
    <Container>
      <Table
        columns={columns}
        rows={data}
        header={false}
      />
    </Container>
  ),

  "Ellipsis": (
    <Container>
      <Table
        columns={[
          {
            header: "Language",
            accessor: "lang",
          },
          {
            header: "First Sample",
            accessor: "first",
            ellipsis: true,
          },
          {
            header: "Second Sample",
            accessor: "second",
          },
          {
            header: "Third Sample",
            accessor: "third",
          },
        ]}
        rows={[
          {
            lang: "English",
            first:
              "One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty",
            second: "The quick brown fox jumps over the lazy dog.",
            third:
              "Waltz, bad nymph, for quick jigs vex (pangram: not one-to-one translation)",
          },
          {
            lang: "French",
            first:
              "Un Deux Trois Quatre Cinq Six Sept Huit Neuf Dix Onze Treize Quatorze Quinze Seize Dix-sept Dix-neuf Dix-neuf Vingt",
            second: "Le renard brun rapide saute par-dessus le chien paresseux",
            third:
              "Portez ce vieux whisky au juge blond qui fume (pangramme: pas une traduction univoque)",
          },
          {
            lang: "Spanish",
            first:
              "Uno Dos Tres Cuatro Cinco Seis Siete Ocho Nueve Diez Once Doce Trece Catorce Quince Dieciséis Diecisiete Dieciocho Diecinueve Veinte",
            second: "El rápido zorro marrón salta sobre el perro perezoso.",
            third:
              "Whisky bueno: ¡excitad mi frágil pequeña vejez! (pangrama: no traducción uno a uno)",
          },
        ]}
        fixed
      />
    </Container>
  ),

  "Sortable": (
    <Container>
      <Table
        columns={[
          {
            header: "Names",
            accessor: "names",
          },
          {
            header: "Age",
            accessor: "age",
            numeral: true,
          },
          {
            header: "Rank",
            accessor: "rank",
            numeral: true,
          },
          {
            header: "Max Word",
            accessor: "maxWord",
            sort(a, b, sort) {
              let res = a.maxWord.length > b.maxWord.length ? 1 : -1;
              if (sort === "desc") res = -res;
              return res;
            },
          },
        ]}
        rows={[
          {
            names: "Boris Dwayne",
            age: 43,
            rank: 4,
            maxWord: "Onomatopoeia",
          },
          {
            names: "Angel Fish",
            age: 44,
            rank: 2,
            maxWord: "Hungry",
          },
          {
            names: "Derrick Johnson",
            age: 41,
            rank: 3,
            maxWord: "One",
          },
          {
            names: "Carol Tunt",
            age: 42,
            rank: 1,
            maxWord: "Selectables",
          },
        ]}
        sortable
        overflow={false}
      />

      <Container>
        <Table
          columns={expandableColumns}
          rows={expandableRows}
          sortable
        />
      </Container>
    </Container>
  ),

  "Expandable": (
    <Container>
      <Table
        columns={expandableColumns}
        rows={expandableRows}
        overflow={false}
      />
    </Container>
  ),

  Selectable: (
    <Container>
      <Container>
        <Table
          columns={columns}
          rows={data}
          selectable
        />
      </Container>

      <Container>
        <Table
          columns={columns}
          rows={[
            {
              first: "John",
              last: "Doe",
              email: "john@doe.com",
              disableSelection: true,
            },
            {
              first: "Dorothy",
              last: "Boe",
              email: "dorothy@boe.com",
            },
            {
              first: "Baby",
              last: "Moe",
              email: "baby@moe.com",
            },
          ]}
          selectable
        />
      </Container>

      <Container>
        <Table
          columns={expandableColumns}
          rows={expandableRows}
          selectable
        />
      </Container>
    </Container>
  ),

  "Actions": (
    <Container>
      <Container>
        <Table
          columns={columns}
          rows={data}
          selectable
          headerActions={headerActions}
          rowActions={rowActions}
        />
      </Container>

      <Container>
        <Table
          columns={columns}
          rows={[
            {
              first: "John",
              last: "Doe",
              email: "john@doe.com",
              disableSelection: true,
            },
            {
              first: "Dorothy",
              last: "Boe",
              email: "dorothy@boe.com",
            },
            {
              first: "Baby",
              last: "Moe",
              email: "baby@moe.com",
            },
          ]}
          selectable
          headerActions={headerActions}
          rowActions={rowActions}
        />
      </Container>

      <Container>
        <Table
          columns={expandableColumns}
          rows={expandableRows}
          selectable
          headerActions={headerActions}
          rowActions={rowActions}
        />
      </Container>
    </Container>
  ),

  "Custom Filters": () => {
    const columns: Column[] = useMemo(
      () => [
        {
          header: "Project",
          accessor: "project",
        },
        {
          header: "URL",
          accessor: "url",
        },
        {
          header: "Deployed",
          accessor: "deployed",
          format: (value: any) => {
            return ms(Date.now() - value) + " ago";
          },
          numeral: true,
        },
      ],
      [],
    );

    const data = useMemo(
      () => [
        {
          project: "Blog",
          url: "website.com/blog",
          deployed: Date.now() - ms("23 hours"),
          id: "blog",
        },
        {
          project: "Home",
          url: "website.com",
          deployed: Date.now() - ms("1 week"),
          id: "home",
        },
        {
          project: "Design System",
          url: "website.com/design",
          deployed: Date.now() - ms("30 min"),
          id: "design-system",
        },
        {
          project: "Home",
          url: "website.com",
          deployed: Date.now() - ms("2 week"),
          id: "home-2",
        },
      ],
      [],
    );

    const [filter, setFilter] = useState("all");
    const [project, setProject] = useState("all");
    const [search, setSearch] = useState("");

    const timeFilter = useCallback(
      (rows) => {
        if (filter === "all") return rows;
        return rows.filter((r: any) => {
          const hourAgo = Date.now() - ms("1 day");
          return r.deployed >= hourAgo;
        });
      },
      [filter],
    );

    const projectFilter = useCallback(
      (rows) => {
        if (project === "all") return rows;
        return rows.filter((r: any) => r.project === project);
      },
      [project],
    );

    const searchFilter = useCallback(
      (rows) => {
        if (!search) return rows;
        return rows.filter((r: any) =>
          r.project.toLowerCase().includes(search.toLocaleLowerCase())
        );
      },
      [search],
    );

    return (
      <Table
        columns={columns}
        rows={data}
        // caption="A table with a search filter and selectable rows."
        defaultRows={3}
        sortable
        filters={[timeFilter, projectFilter, searchFilter]}
      >
        <Container row align="start" justify="flex-start" gap={0.5}>
          <Switch
            size="small"
            items={[
              {
                name: "All",
                value: "all",
              },
              {
                name: "Recent",
                value: "recent",
              },
            ]}
            width={70}
            active={filter}
            onChange={(f) => setFilter(f)}
          />
          <Select
            width={150}
            size="small"
            placeholder="Select Project"
            defaultValue="all"
            onChange={(e) => setProject(e ?? "")}
            options={[
              { text: "All Projects", value: "all" },
              ...data.map((row) => ({
                text: row.project,
                value: row.project,
              })).filter((item, index, array) => {
                return array.findIndex((fItem) => {
                  return fItem.text === item.text &&
                    fItem.value === item.value;
                }) === index;
              }),
            ]}
          >
          </Select>
          <SearchInput
            size="small"
            placeholder="Search Project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            width={250}
          />
          <Button size="small" type="primary" variant="inline">
            Reset all filters
          </Button>
        </Container>
        <Spacer y={0.25} />
      </Table>
    );
  },
};
