import Toggle from ".";
import Container from "../container";

export default {
  Default: (
    <Container>
      <Container>
        <Toggle />
      </Container>

      <Container>
        <Toggle checked={true} />
      </Container>
    </Container>
  ),

  Disabled: (
    <Container>
      <Container>
        <Toggle disabled/>
      </Container>

      <Container>
        <Toggle disabled checked={true} />
      </Container>
    </Container>
  ),
};
