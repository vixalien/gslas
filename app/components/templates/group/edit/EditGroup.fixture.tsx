import { parseData } from "~/lib/data";
import { EditGroup } from ".";
import { getRandomFullGroup } from "../fixture-data";

export default {
  Create: (
    <EditGroup
      data={parseData({})}
    />
  ),
  Edit: (
    <EditGroup
      data={parseData({
        values: getRandomFullGroup(),
      })}
      editing={true}
      button="Update Group"
      submitting="Updating Group..."
    />
  ),
};
