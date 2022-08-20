import Container from "~/components/atoms/container";
import Note from ".";
import Button from "../button";

export default {
  Default: <Note>This note details some information.</Note>,

  "No Label": <Note label={false}>This note details some information.</Note>,

  "Custom Label": (
    <Note label="Custom">This note details some information.</Note>
  ),

  "Sizes": (
    <Container row align="start">
      <Container>
        <Note size="small">This small note details some information.</Note>
      </Container>
      <Container>
        <Note>This note details some information.</Note>
      </Container>
      <Container>
        <Note size="large">This large note details some information.</Note>
      </Container>
    </Container>
  ),

  "With Action": (
    <Container>
      <Note action={<Button size="small">Reset Password</Button>}>
        Forgot your password?
      </Note>
      <Note action={<Button size="small" color="secondary">Hello</Button>}>
        This note details a large amount information that could potentially wrap
        into two or more lines, forcing the height of the Note to be larger.
      </Note>
    </Container>
  ),

  "Types": (
    <Container>
      <Note type="surface">
        This note details some information.
      </Note>
      <Note type="primary">This note details some information.</Note>
      <Note type="secondary">
        This note details some secondary information.
      </Note>
      <Note type="success">This note details a success.</Note>
      <Note type="error">This note details an error.</Note>
      <Note type="warning">This note details a warning.</Note>
    </Container>
  ),

  "Filled": (
    <Container>
      <Note type="surface" variant="fill">
        This note details some information.
      </Note>
      <Note type="primary" variant="fill">
        This note details some information.
      </Note>
      <Note type="secondary" variant="fill">
        This note details some secondary information.
      </Note>
      <Note type="success" variant="fill">This note details a success.</Note>
      <Note type="error" variant="fill">This note details an error.</Note>
      <Note type="warning" variant="fill">This note details a warning.</Note>
    </Container>
  ),

  "Contrast": (
    <Container>
      <Note type="surface" variant="contrast">
        This note details some information.
      </Note>
      <Note type="primary" variant="contrast">
        This note details some information.
      </Note>
      <Note type="secondary" variant="contrast">
        This note details some secondary information.
      </Note>
      <Note type="success" variant="contrast">
        This note details a success.
      </Note>
      <Note type="error" variant="contrast">This note details an error.</Note>
      <Note type="warning" variant="contrast">
        This note details a warning.
      </Note>
    </Container>
  ),
};
