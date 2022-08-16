import Container from "~/components/atoms/container";
import Icons from "~/components/atoms/icons";
import Input, { SearchInput } from ".";

export default {
  Default: (
    <Container row>
      <Container>
        <Input placeholder="Small" size="small" />
      </Container>

      <Container>
        <Input placeholder="Medium" />
      </Container>

      <Container>
        <Input placeholder="Large" size="large" />
      </Container>
    </Container>
  ),

  Valid: (
    <Container>
      <Input placeholder="I'm valid" valid />
    </Container>
  ),

  Error: (
    <Container>
      <Container>
        <Input placeholder="I'm invalid" error />
      </Container>

      <Container>
        <Input placeholder="I'm invalid" error="Something isn't right!" />
      </Container>
    </Container>
  ),

  Clearable: (
    <Container>
      <Input
        placeholder="Start typing and you'll see an option to clear this"
        clearable
      />
      <Input placeholder="I'm both clearable and valid" clearable valid />
    </Container>
  ),

  "Prefix & Suffix": (
    <Container>
      <Container>
        <Input placeholder="Username" prefix={<Icons.User />} />
      </Container>
      <Container>
        <Input placeholder="Password" suffix={<Icons.Lock />} />
      </Container>
    </Container>
  ),

  Label: (
    <Container>
      <Input placeholder="Password" label="Enter your password" />
    </Container>
  ),

  Disabled: (
    <Container>
      <Input placeholder="Password" label="Enter your password" disabled />
    </Container>
  ),

  "Search Input": (
    <Container>
      <Container>
        <SearchInput placeholder="Search" />
      </Container>
    </Container>
  ),
};
