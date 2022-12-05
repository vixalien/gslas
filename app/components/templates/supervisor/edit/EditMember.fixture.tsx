import { parseData } from "~/lib/data";
import { EditSupervisor } from ".";

import { getRandomSupervisor } from "../fixture-data";

export default {
  Create: <EditSupervisor />,
  Edit: (
    <EditSupervisor
      data={parseData({
        values: getRandomSupervisor(),
      })}
      editing={true}
      button="Update Supervisor"
      submitting="Updating Supervisor..."
    />
  ),
};
