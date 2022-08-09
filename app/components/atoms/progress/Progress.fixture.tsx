import Progress from ".";
import Container from "../container";

export default {
  Progress: (
    <Container align="left">
      <Container>
        <Progress value={10} max={100} />
      </Container>
      <Container>
        <Progress value={45} max={100} />
      </Container>
      <Container>
        <Progress value={75} max={100} />
      </Container>
    </Container>
  ),
};
