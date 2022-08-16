import Container from "~/components/atoms/container";
import Icons from "~/components/atoms/icons";
import Select from ".";

const colors = [
  { value: "red", text: "Red" },
  { value: "green", text: "Green" },
  { value: "blue", text: "Blue" },
];

const cars = {
  title: "Cars",
  options: [
    { value: "bmw", text: "BMW" },
    { value: "vw", text: "Volkswagen" },
    { value: "benz", text: "Mercedes-Benz" },
    { value: "audi", text: "Audi" },
    { value: "porsche", text: "Porsche" },
    { divider: true },
    { value: "honda", text: "Honda" },
    { value: "nissan", text: "Nissan" },
    { value: "toyota", text: "Toyota" },
    { value: "mazda", text: "Mazda" },
    { value: "suzuki", text: "Suzuki", disabled: true },
    { divider: true },
    { value: "gm", text: "General Motors" },
    { value: "ford", text: "Ford" },
    { value: "tesla", text: "Tesla" },
    { value: "chevy", text: "Chevrolet" },
    { value: "jeep", text: "Jeep" },
  ],
};

const countries = [
  {
    title: "Africa",
    options: [
      { value: "rwanda", text: "Rwanda" },
      { value: "egypt", text: "Egypt" },
      { value: "nigeria", text: "Nigeria" },
      { value: "guinea", text: "Guinea" },
      { value: "somalia", text: "Somalia" },
    ],
  },
  {
    title: "Europe",
    options: [
      { value: "lithuania", text: "Lithuania" },
      { value: "france", text: "France" },
      { value: "wales", text: "Wales" },
      { value: "georgia", text: "Georgia" },
      { value: "turkey", text: "Turkey" },
    ],
  },
  {
    title: "Asia",
    options: [
      { value: "russia", text: "Russia" },
      { value: "china", text: "China" },
      { value: "singapore", text: "Singapore" },
      { value: "vietnam", text: "Vietnam" },
      { value: "saudi", text: "Saudi Arabia" },
    ],
  },
];

export default {
  Default: (
    <Container>
      <Select
        label="Choose a color"
        options={colors}
      />
    </Container>
  ),

  Sizes: (
    <Container row>
      <Container>
        <Select
          label="Choose a color"
          options={colors}
          size="small"
        />
      </Container>

      <Container>
        <Select
          label="Choose a color"
          options={colors}
        />
      </Container>

      <Container>
        <Select
          label="Choose a color"
          options={colors}
          size="large"
        />
      </Container>
    </Container>
  ),

  Valid: (
    <Container>
      <Select placeholder="I'm valid" options={colors} valid />
    </Container>
  ),

  Error: (
    <Container>
      <Container>
        <Select placeholder="I'm invalid" options={colors} error />
      </Container>

      <Container>
        <Select
          placeholder="I'm invalid"
          options={colors}
          error="Something isn't right!"
        />
      </Container>
    </Container>
  ),

  "Prefix & Suffix": (
    <Container>
      <Container>
        <Select
          label="Choose a color"
          options={colors}
          prefix={<Icons.Edit />}
        />
      </Container>

      <Container>
        <Select
          label="Choose a color"
          options={colors}
          suffix={<Icons.Edit />}
        />
      </Container>
    </Container>
  ),

  Disabled: (
    <Container>
      <Select
        label="Choose a color"
        options={colors}
        disabled
      />
    </Container>
  ),

  "Dividers": (
    <Container>
      <Select
        label="Choose a option"
        placeholder="Car"
        options={cars.options}
      />
    </Container>
  ),

  "Default Value": (
    <Container>
      <Select
        label="Choose a single option"
        options={colors}
        defaultValue="green"
      />
    </Container>
  ),

  "Clearable": (
    <Container>
      <Select
        label="Choose a single option"
        options={colors}
        clearable
      />
    </Container>
  ),

  "Groups": (
    <Container>
      <Container>
        <Select
          label="Choose a car"
          groups={[cars]}
        />
      </Container>

      <Container>
        <Select
          label="Choose a country from multiple groups"
          groups={countries}
        />
      </Container>
    </Container>
  ),

  "Multiple Select": (
    <Container>
      <Container>
        <Select
          label="Choose cars"
          groups={[cars]}
          multiple={true}
        />
      </Container>

      <Container>
        <Select
          label="Choose countries from multiple groups"
          groups={countries}
          multiple={true}
        />
      </Container>
    </Container>
  ),

  "Many Groups (Overflow)": (
    <Container>
      <Container>
        <Select
          label="Choose a country or a car"
          groups={[
            ...countries,
            cars,
          ]}
          multiple={true}
        />
      </Container>
    </Container>
  ),

  "Callback ": (
    <Container>
      <Container>
        <Select
          label="Choose a conutry from multiple groups"
          groups={countries}
          onChange={(value) => alert("You selected: " + value)}
        />
      </Container>

      <Select
        label="Choose countries from multiple groups"
        groups={countries}
        multiple={true}
        onChange={(value) => alert("You selected: " + value)}
      />
    </Container>
  ),
};
