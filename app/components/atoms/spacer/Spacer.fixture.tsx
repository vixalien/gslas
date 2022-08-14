import Spacer from ".";
import Container from "../container";
import { BlueContainer } from "../container/Container.fixture";

export default {
  Vertical: (
    <Container gap={0}>
      <BlueContainer>Next is a gap with y = 1</BlueContainer>
      <Spacer y={1} />
      <BlueContainer>Next is a gap with y = 2</BlueContainer>
      <Spacer y={2} />
      <BlueContainer>Next is a gap with y = 3</BlueContainer>
      <Spacer y={3} />
      <BlueContainer />
    </Container>
  ),

  Horizontal: (
    <Container row gap={0}>
      <BlueContainer>Next is a gap with x = 1</BlueContainer>
      <Spacer x={1} />
      <BlueContainer>Next is a gap with x = 2</BlueContainer>
      <Spacer x={2} />
      <BlueContainer>Next is a gap with x = 3</BlueContainer>
      <Spacer x={3} />
      <BlueContainer />
    </Container>
  ),
};
