import Button from "~/components/molecules/button";
import Input from "~/components/molecules/input";
import Stack from ".";
import Text from "../text";

const Box = () => {
  return (
    <div
      style={{
        backgroundColor: "var(--primary-color)",
        width: 48,
        height: 48,
        borderRadius: 5,
      }}
    >
    </div>
  );
};

export default {
  Default: (
    <Stack gap={3}>
      <Box />
      <Box />
      <Box />
    </Stack>
  ),

  Responsive: (
    <Stack
      gap={{
        sm: 2,
        md: 5,
        lg: 10,
      }}
      direction={{
        sm: "column",
        lg: "row",
      }}
    >
      <Box />
      <Box />
      <Box />
    </Stack>
  ),

  Layout: (
    <Stack direction="column" gap={12}>
      <Stack align="center" justify="space-between">
        <Text>App</Text>
        <Stack gap={8}>
          <Button variant="ghost" size="small">Contact</Button>
          <Button variant="ghost" size="small">Support</Button>
          <Button variant="ghost" size="small">Login</Button>
          <Button variant="default" size="small">Sign Up</Button>
        </Stack>
      </Stack>
      <Stack direction="column" gap={8}>
        <Stack
          direction={{
            sm: "column",
            md: "row",
            lg: "row",
          }}
          gap={{
            sm: 8,
            md: 12,
            lg: 16,
          }}
        >
          <Input placeholder="Username" />
          <Input placeholder="Password" error="Something ain't right" />
        </Stack>
        <Button>Login</Button>
      </Stack>
    </Stack>
  ),
};
