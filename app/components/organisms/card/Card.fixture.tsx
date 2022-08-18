import Container from "~/components/atoms/container";
import type { Type } from "~/components/atoms/variables";
import { types } from "~/components/atoms/variables";
import Button from "~/components/molecules/button";
import Card from ".";

export default {
  Default: (
    <Container row>
      <Card
        title="Savings per day"
        description="Maybe some data here and there"
      />
    </Container>
  ),

  "Hero Cards": (
    <Container row>
      <Card hero="1300$" title="Savings per day" />
      <Card
        title="Card"
        description="The quick brown fox jumps over the lazy dog"
        hero
      />
    </Container>
  ),

  "With Footer": (
    <Card
      title="The quick brown fox jumps over the lazy dog"
      description="The quick brown fox jumps over the lazy dog"
      status="The quick brown fox jumps over the lazy dog"
      actions={<Button size="small">Hello</Button>}
    />
  ),

  Disabled: (
    <Card
      title="The quick brown fox jumps over the lazy dog"
      description="The quick brown fox jumps over the lazy dog"
      status="The quick brown fox jumps over the lazy dog"
      actions={<Button size="small">Hello</Button>}
      disabled
    />
  ),

  "Disabled Content only": (
    <Card
      title="The quick brown fox jumps over the lazy dog"
      description="The quick brown fox jumps over the lazy dog"
      status="The quick brown fox jumps over the lazy dog"
      actions={<Button size="small">Hello</Button>}
      disabled="content"
    />
  ),

  "Disabled Footer only": (
    <Card
      title="The quick brown fox jumps over the lazy dog"
      description="The quick brown fox jumps over the lazy dog"
      status="The quick brown fox jumps over the lazy dog"
      actions={<Button size="small">Hello</Button>}
      disabled="footer"
    />
  ),

  "Types": (
    <Container row>
      {types.map((type) => {
        return (
          <Card
            key={type}
            title="The quick brown fox jumps over the lazy dog"
            description="The quick brown fox jumps over the lazy dog"
            status="The quick brown fox jumps over the lazy dog"
            actions={<Button size="small">Hello</Button>}
            type={type as Type}
          />
        );
      })}
    </Container>
  ),
};
