import { useState } from "react";
import Button from "~/components/molecules/button";
import { RadioGroup, RadioItem } from ".";
import Container from "../container";

export default {
  Default: () => {
    const [value, setValue] = useState("one");

    return (
      <RadioGroup name="check" onChange={setValue} value={value}>
        <Container>
          <Container>
            <RadioItem value="one">Option 1</RadioItem>
          </Container>

          <Container>
            <RadioItem value="two">Option 2</RadioItem>
          </Container>
        </Container>
      </RadioGroup>
    );
  },

  Disabled: () => {
    const [value, setValue] = useState("one");

    return (
      <RadioGroup
        name="check"
        onChange={setValue}
        value={value}
        disabled={true}
      >
        <Container>
          <Container>
            <RadioItem value="one">Option 1</RadioItem>
          </Container>

          <Container>
            <RadioItem value="two">Option 2</RadioItem>
          </Container>
        </Container>
      </RadioGroup>
    );
  },

  Required: () => {
    const [value, setValue] = useState<string | null>(null);

    return (
      <form>
        <RadioGroup
          required
          value={value}
          onChange={setValue}
          label="Required Radio Example"
          name="data"
        >
          <Container>
            <Container>
              <RadioItem value="one">Option 1</RadioItem>
            </Container>

            <Container>
              <RadioItem value="two">Option 2</RadioItem>
            </Container>
          </Container>
        </RadioGroup>
        <br />
        <Button>Submit</Button>
      </form>
    );
  },
};
