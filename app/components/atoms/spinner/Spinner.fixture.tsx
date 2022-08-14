import Spinner from ".";
import Container from "../container";

export default {
  Default: (
    <Container>
      <Spinner />
    </Container>
  ),

  "Custom Size": (
    <Container>
      <Spinner size={32} />
    </Container>
  ),
};
