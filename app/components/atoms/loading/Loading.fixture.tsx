import Loading from ".";
import Container from "../container";
import { Type, types } from "../variables";

export default {
  Default: <Loading />,

  Text: <Loading>Loading</Loading>,

  Types: (
    <Container row>
      {types.map((type) => {
        return <Loading type={type as Type} key={type} />;
      })}
    </Container>
  ),

  Size: (
    <Container>
      <Loading size="8px" />
      <Loading size="14px" />
      <Loading size="24px" />
      <Loading size="32px" />
      <Loading size="48px" />
    </Container>
  ),
};
