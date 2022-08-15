import Icons from "~/components/atoms/icons";
import * as Menu from ".";

export default {
  Default: (
    <Menu.Menu arrow={true}>
      <Menu.Item>New Item</Menu.Item>

      <Menu.Item>New Incognito Tab</Menu.Item>

      <Menu.Divider />

      <Menu.Title>Title</Menu.Title>

      <Menu.Item prefix={<Icons.TickInline />}>Bookmarks</Menu.Item>

      <Menu.Item suffix={<Icons.Grid />} prefix={<Icons.Grid />}>
        Tabs
      </Menu.Item>

      <Menu.Item disabled>History</Menu.Item>
    </Menu.Menu>
  ),
};
