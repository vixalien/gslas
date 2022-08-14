import Container from "~/components/atoms/container"
import Select from "."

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
  ]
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
    ]
  },
  {
    title: "Europe",
    options: [
      { value: "lithuania", text: "Lithuania" },
      { value: "france", text: "France" },
      { value: "wales", text: "Wales" },
      { value: "georgia", text: "Georgia" },
      { value: "turkey", text: "Turkey" },
    ]
  },
  {
    title: "Asia",
    options: [
      { value: "russia", text: "Russia" },
      { value: "china", text: "China" },
      { value: "singapore", text: "Singapore" },
      { value: "vietnam", text: "Vietnam" },
      { value: "saudi", text: "Saudi Arabia" },
    ]
  }
]

export default {
  Default: <Container align={"start"}>
    <Select
      label="Choose an color"
      options={colors}
    />
  </Container>,

  Disabled: <Container align={"start"}>
    <Select
      label="Choose an color"
      options={colors}
      disabled
    />
  </Container>,

  "Dividers": <Container align={"start"}>
    <Select
      label="Choose an option"
      placeholder="Car"
      options={cars.options}
    />
  </Container>,

  "Default Value": <Container align={"start"}>
    <Select
      label="Choose a single option"
      options={colors}
      defaultValue="green"
    />
  </Container>,

  "Groups": <Container>
    <Container align={"start"}>
      <Select
        label="Choose a car"
        groups={[cars]}
      />
    </Container>

    <Container align={"start"}>
      <Select
        label="Choose a country from multiple groups"
        groups={countries}
      />
    </Container>
  </Container>,

  "Multiple Select": <Container>
    <Container align={"start"}>
      <Select
        label="Choose cars"
        groups={[cars]}
        multiple={true}
      />
    </Container>

    <Container align={"start"}>
      <Select
        label="Choose countries from multiple groups"
        groups={countries}
        multiple={true}
      />
    </Container>
  </Container>,

  "Many Groups (Overflow)": <Container>
    <Container align={"start"}>
      <Select
        label="Choose a country or a car"
        groups={[
          ...countries,
          cars
        ]}
        multiple={true}
      />
    </Container>
  </Container>,

  "Callback ": <Container>
    <Container align={"start"}>
      <Select
        label="Choose a conutry from multiple groups"
        groups={countries}
        onChange={value => alert("You selected: " + value)}
      />
    </Container>

    <Select
      label="Choose countries from multiple groups"
      groups={countries}
      multiple={true}
      onChange={value => alert("You selected: " + value)}
    />
  </Container>
}
