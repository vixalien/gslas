import { useState } from "react";
import Checkbox from ".";
import Container from "../container";

export default {
  Default: (
    <Container align="flex-start">
      <Checkbox>Option 1</Checkbox>
    </Container>
  ),

  Managed() {
    const [checked, setChecked] = useState(false);

    return (
      <Checkbox checked={checked} onChange={() => setChecked(!checked)}>
        Option 1
      </Checkbox>
    );
  },

  Checked: (
    <Container align="flex-start">
      <Checkbox defaultChecked>By default, I'm checked</Checkbox>
    </Container>
  ),

  Indeterminate: (
    <Container align="flex-start">
      <Checkbox indeterminate>Indeterminate Option</Checkbox>
    </Container>
  ),

  "No Label": (
    <Container align="flex-start">
      <Checkbox />
    </Container>
  ),

  Disabled: (
    <Container align="flex-start">
      <Checkbox disabled>Option 1</Checkbox>
      <Checkbox disabled defaultChecked>By default, I'm checked</Checkbox>
      <Checkbox disabled indeterminate>Indeterminate Option</Checkbox>
    </Container>
  ),

  "Overflowing Text": (
    <Container align="flex-start">
      <Checkbox>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae nemo
        minus, nulla ipsam quae facere accusamus eveniet sunt. Vero, enim,
        obcaecati id, quos rerum blanditiis voluptates sit amet ducimus atque
        quod iure. Incidunt quis dicta similique veritatis hic sit suscipit?
        Vero, est voluptatibus! Aspernatur nulla hic incidunt eveniet ea facere
        praesentium a, dolore vero repudiandae consequuntur sint quibusdam quae
        assumenda placeat dolores accusantium, sunt fuga quis. Molestiae nulla,
        enim maxime dolorem ea animi deserunt illum nemo similique, repudiandae
        eum expedita nisi tempora est vero commodi magni sit. Deleniti
        blanditiis architecto ipsam omnis velit ut, minus cumque debitis,
        accusamus temporibus quas.
      </Checkbox>
    </Container>
  ),

  Label: (
    <Container align="flex-start">
      <Checkbox label="Checkbox">Option 1</Checkbox>
    </Container>
  ),
};
