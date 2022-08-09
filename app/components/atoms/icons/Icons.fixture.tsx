import Icons, { Icon, IconMeta, IconMetas } from ".";
import Container from "../container";
import Text from "../text";
import AllIcons from "microns/icons.json";

const text = "The quick brown fox jumps over the lazy dog. ";

export default {
  Default: Icons.Audio,

  Alignment: (
    <Container>
      <Container>
        <Text>
          {text} <Icons.Info align="top" />
        </Text>
      </Container>

      <Container>
        <Text>
          {text} <Icons.Info align="bottom" />
        </Text>
      </Container>

      <Container>
        <Text>
          {text} <Icons.Info align="middle" />
        </Text>
      </Container>
    </Container>
  ),

  Color: <Icons.Info align="middle" color="var(--success-color)" />,

  Size: (
    <Container>
      <Container>
        <Icons.Info size={12} />
      </Container>

      <Container>
        <Icons.Info size={24} />
      </Container>

      <Container>
        <Icons.Info size={32} />
      </Container>
    </Container>
  ),

  "With Text": (
    <Container>
      <Text>
        Hello World <Icons.Text />
      </Text>
    </Container>
  ),

  "All Icons": (
    <Container>
      {(AllIcons as IconMetas).map((icon) => {
        const title = icon.name.split(" ").join("");
        const Icon = Icons[title as Icon];

        return (
          <Text key={title}>
            <Icon /> - <Text format="bold">{title}</Text>
          </Text>
        );
      })}
    </Container>
  ),
};
