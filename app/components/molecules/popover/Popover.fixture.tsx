import Popover from ".";
import Container from "../../atoms/container";
import Text from "../../atoms/text";
import Button from "../button";

const SampleText = () => {
  return (
    <div>
      <Text tag="h1">
        Sample Text
      </Text>

      <Text>This is some sample text. to show popovers above.</Text>
    </div>
  );
};

const PopoverContent = () => (
  <div
    style={{
      color: "var(--surface-text-color)",
      borderRadius: 10,
      width: 200,
      padding: 24,
      background: "var(--surface-background-color)",
      textAlign: "center",
    }}
  >
    Popover content
  </div>
);

export default {
  Default: (
    <Container align="center">
      <Popover trigger={<Button>Open Popover</Button>}>
        <PopoverContent />
      </Popover>
    </Container>
  ),

  Disabled: (
    <Container align="center">
      <Popover trigger={<Button>Open Popover</Button>} disabled>
        <PopoverContent />
      </Popover>
    </Container>
  ),

  Callback: (
    <Container align="center">
      <Popover
        trigger={<Button>Open Popover</Button>}
        onOpen={() => alert("opened")}
      >
        <PopoverContent />
      </Popover>
    </Container>
  ),

  Popover: (
    <Container>
      <Container row>
        <Container align="center">
          <Popover trigger={<Button>Open Popover</Button>} position="top">
            <span>The Evil Rabbit Jumped over the Fence</span>
          </Popover>
        </Container>

        <Container align="center">
          <Popover trigger={<Button>Open Popover</Button>} position="bottom">
            <span>The Evil Rabbit Jumped over the Fence</span>
          </Popover>
        </Container>

        <Container align="center">
          <Popover trigger={<Button>Open Popover</Button>} position="right">
            <span>The Evil Rabbit Jumped over the Fence</span>
          </Popover>
        </Container>

        <Container align="center">
          <Popover trigger={<Button>Open Popover</Button>} position="left">
            <span>The Evil Rabbit Jumped over the Fence</span>
          </Popover>
        </Container>
      </Container>
    </Container>
  ),
};
