import Container from "~/components/atoms/container";
import type { SwitchItem } from ".";
import Switch from ".";

const items: SwitchItem[] = [
  {
    name: "Source",
    value: "source",
  },
  {
    name: "Plugins",
    value: "plugins",
  },
];

export default {
  Default: <Switch items={items} active="source" width={90} />,

  Disabled: (
    <Switch
      items={[
        {
          name: "Source",
          value: "source",
        },
        {
          name: "Output",
          value: "output",
          disabled: true,
        },
      ]}
      width={90}
    />
  ),

  Sizes: (
    <Container justify="space-between" row align="flex-start">
      <Switch items={items} active="source" width={90} size="small" />
      <Switch items={items} active="source" width={90} />
      <Switch items={items} active="source" width={90} size="large" />
    </Container>
  ),

  Tooltip: (
    <Container align="flex-start">
      <Switch
        items={[
          {
            name: "Source",
            value: "source",
            tooltipText: "This is the source tooltip",
          },
          {
            name: "Plugins",
            value: "plugins",
            tooltipText: "This is the plugins tooltip",
          },
        ]}
        active="source"
        width={90}
        size="small"
      />
    </Container>
  ),
};
