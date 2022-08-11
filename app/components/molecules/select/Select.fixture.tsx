import Container from "~/components/atoms/container"
import Select from "."

export default {
  Default: <Container align={"start"}>
    <Select
      label="Choose an option"
      options={[
        { value: "1", text: "One" },
        { value: "2", text: "Two" },
      ]}
    />
  </Container>,

  "Single Select": <Container align={"start"}>
    <Select
      label="Choose a single option"
      groups={[
        {
          title: "Group of options",
          options: [
            { value: "1", text: "One" },
            { value: "2", text: "Two" },
            { value: "3", text: "Three" },
            { divider: true },
            { value: "4", text: "Four", disabled: true },
            { value: "5", text: "Five" },
          ]
        }
      ]}
      defaultValue="1"
    />
  </Container>,

  "Multiple Select": <Container align={"start"}>
    <Select
      label="Choose many options"
      multiple
      groups={[
        {
          title: "Group of options",
          options: [
            { value: "1", text: "One" },
            { value: "2", text: "Two" },
            { value: "3", text: "Three" },
            { divider: true },
            { value: "4", text: "Four", disabled: true },
            { value: "5", text: "Five" },
          ]
        }
      ]}
    />
  </Container>,

  "Multiple groups": <Container>
    <Container align={"start"}>
      <Select
        placeholder="Choose a single option"
        groups={[
          {
            title: "Group of options",
            options: [
              { value: "1", text: "One" },
              { value: "2", text: "Two" },
              { value: "3", text: "Three" },
              { divider: true },
              { value: "4", text: "Four", disabled: true },
              { value: "5", text: "Five" },
            ]
          },
          {
            title: "A second group of options",
            options: [
              { value: "1", text: "One" },
              { value: "2", text: "Two" },
              { value: "3", text: "Three" },
              { divider: true },
              { value: "4", text: "Four", disabled: true },
              { value: "5", text: "Five" },
            ]
          }
        ]}
        defaultValue="1"
      />
    </Container>

    <Container align={"start"}>
      <Select
        placeholder="Absurd number of groups"
        groups={[
          {
            title: "The first group of options",
            options: [
              { value: "1", text: "One" },
              { value: "2", text: "Two" },
              { value: "4", text: "Four", disabled: true },
              { value: "5", text: "Five" },
            ]
          },
          {
            title: "The second group of options",
            options: [
              { value: "1", text: "One" },
              { value: "2", text: "Two" },
              { value: "4", text: "Four", disabled: true },
              { value: "5", text: "Five" },
            ]
          },
          {
            title: "Another group of options",
            options: [
              { value: "1", text: "One" },
              { value: "2", text: "Two" },
              { value: "3", text: "Three" },
              { divider: true },
              { value: "4", text: "Four", disabled: true },
              { value: "5", text: "Five" },
            ]
          },
          {
            title: "Yet another group of options",
            options: [
              { value: "1", text: "One" },
              { value: "2", text: "Two" },
              { value: "4", text: "Four", disabled: true },
              { value: "5", text: "Five" },
            ]
          }
        ]}
        defaultValue="1"
      />
    </Container>
  </Container>,

  "Callback ": <Container align={"start"}>
    <Select
      label="Choose a single option"
      groups={[
        {
          title: "Group of options",
          options: [
            { value: "1", text: "One" },
            { value: "2", text: "Two" },
            { value: "3", text: "Three" },
            { divider: true },
            { value: "4", text: "Four", disabled: true },
            { value: "5", text: "Five" },
          ]
        }
      ]}
      onChange={value => alert("You selected: " + value)}
    />
  </Container>
}
