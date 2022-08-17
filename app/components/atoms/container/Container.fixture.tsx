import type { ContainerProps } from ".";
import Container from ".";

export const BlueContainer = (
  { style, children, ...props }: Omit<ContainerProps, "children"> & {
    children?: any;
  },
) => {
  return (
    <Container
      style={{
        backgroundColor: "var(--success-color)",
        color: "var(--surface-text-color)",
        padding: 10,
        borderRadius: 5,
        ...style,
      }}
      flex={1}
      {...props}
    >
      {children || "Container"}
    </Container>
  );
};

export default {
  Rows: (
    <Container>
      <BlueContainer />
      <BlueContainer />
    </Container>
  ),

  Columns: (
    <Container row>
      <BlueContainer />
      <BlueContainer />
    </Container>
  ),

  Flexboxes: (
    <Container row>
      <BlueContainer flex={1}>Flex = 1</BlueContainer>
      <BlueContainer flex={2}>Flex = 2</BlueContainer>
      <BlueContainer flex={3}>Flex = 3</BlueContainer>
      <BlueContainer flex="0 0 50px">50px</BlueContainer>
    </Container>
  ),

  Mix: (
    <Container row>
      <BlueContainer>
        Container
      </BlueContainer>

      <BlueContainer flex={2}>
        Container
      </BlueContainer>

      <Container flex={3}>
        <BlueContainer>
          Container
        </BlueContainer>

        <BlueContainer>
          Container
        </BlueContainer>
      </Container>
    </Container>
  ),

  Alignment: (
    <Container>
      <Container row>
        <BlueContainer flex={2} style={{ height: 100 }}>
          Container
        </BlueContainer>

        <BlueContainer style={{ alignSelf: "flex-start" }}>
          Container
        </BlueContainer>

        <BlueContainer style={{ alignSelf: "center" }}>
          Container
        </BlueContainer>

        <BlueContainer style={{ alignSelf: "flex-end" }}>
          Container
        </BlueContainer>
      </Container>

      <Container>
        <BlueContainer>
          Container
        </BlueContainer>

        <BlueContainer style={{ alignSelf: "flex-start" }}>
          Container
        </BlueContainer>

        <BlueContainer style={{ alignSelf: "center" }}>
          Container
        </BlueContainer>

        <BlueContainer style={{ alignSelf: "flex-end" }}>
          Container
        </BlueContainer>
      </Container>
    </Container>
  ),

  Responsive: (
    <Container direction={["column", "column", "row"]}>
      <BlueContainer>
        Left
      </BlueContainer>

      <BlueContainer>
        Right
      </BlueContainer>
    </Container>
  ),

  Gaps: (
    <Container row gap={0.5}>
      <BlueContainer>
        Container
      </BlueContainer>

      <BlueContainer>
        Container
      </BlueContainer>

      <Container gap={2}>
        <BlueContainer>
          Container
        </BlueContainer>

        <BlueContainer>
          Container
        </BlueContainer>
      </Container>
    </Container>
  ),
};
