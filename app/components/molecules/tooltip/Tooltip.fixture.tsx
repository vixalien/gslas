import Tooltip, { TooltipProps } from ".";
import Container from "../../atoms/container";
import Text from "../../atoms/text";

const TooltipFixture = (
  { text, ...props }: Omit<TooltipProps, "text" | "children"> & { text?: any },
) => {
  return (
    <Tooltip text={text || "Tooltip"} {...props}>
      <Text>Tooltip</Text>
    </Tooltip>
  );
};

const SampleText = () => {
  return (
    <div>
      <Text tag="h1">
        Sample Text
      </Text>

      <Text>This is some sample text. to show tooltips above.</Text>
    </div>
  );
};

export default {
  Tooltip: (
    <Container>
      <SampleText />

      <Container row style={{ padding: 50 }}>
        <Container align="center">
          <Tooltip text="The Evil Rabbit Jumped over the Fence" position="top">
            <span>Top</span>
          </Tooltip>
        </Container>

        <Container align="center">
          <Tooltip
            text="The Evil Rabbit Jumped over the Fence"
            position="bottom"
          >
            <span>Bottom</span>
          </Tooltip>
        </Container>

        <Container align="center">
          <Tooltip
            text="The Evil Rabbit Jumped over the Fence"
            position="right"
          >
            <span>Right</span>
          </Tooltip>
        </Container>

        <Container align="center">
          <Tooltip text="The Evil Rabbit Jumped over the Fence" position="left">
            <span>Left</span>
          </Tooltip>
        </Container>
      </Container>
    </Container>
  ),

  Types: (
    <Container>
      <SampleText />

      <Container
        direction={["column", "column", "row"]}
        style={{ padding: 50 }}
      >
        <Container align="center">
          <Tooltip text="The Evil Rabbit Jumped over the Fence" type="surface">
            <span>Default</span>
          </Tooltip>
        </Container>

        <Container align="center">
          <Tooltip text="The Evil Rabbit Jumped over the Fence" type="primary">
            <span>Primary</span>
          </Tooltip>
        </Container>

        <Container align="center">
          <Tooltip
            text="The Evil Rabbit Jumped over the Fence"
            type="secondary"
          >
            <span>Secondary</span>
          </Tooltip>
        </Container>

        <Container align="center">
          <Tooltip text="The Evil Rabbit Jumped over the Fence" type="error">
            <span>Error</span>
          </Tooltip>
        </Container>

        <Container align="center">
          <Tooltip text="The Evil Rabbit Jumped over the Fence" type="warning">
            <span>Warning</span>
          </Tooltip>
        </Container>
      </Container>
    </Container>
  ),
};
