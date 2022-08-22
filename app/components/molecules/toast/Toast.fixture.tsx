import { toast } from ".";
import Button from "../button";

export default {
  Default: (
    <Button onClick={() => toast("Hello World!")}>
      Show Toast
    </Button>
  ),
};
