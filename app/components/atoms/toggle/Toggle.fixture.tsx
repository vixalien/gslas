import Toggle from ".";
import Container from "../container";

export default {
  Default: (
    <Container>
      <Container>
        <Toggle />
      </Container>

      <Container>
        <Toggle defaultChecked={true} />
      </Container>
    </Container>
  ),

  Disabled: (
    <Container>
      <Container>
        <Toggle disabled />
      </Container>

      <Container>
        <Toggle disabled defaultChecked={true} />
      </Container>
    </Container>
  ),
};
