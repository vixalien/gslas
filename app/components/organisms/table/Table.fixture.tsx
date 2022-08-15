import Container from "~/components/atoms/container";
import Table, { Column, Row } from ".";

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
};
