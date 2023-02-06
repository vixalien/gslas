import { parseData } from "~/lib/data";
import { EditPartner } from ".";

import { getRandomPartner } from "../fixture-data";

export default {
  Create: <EditPartner />,
  Edit: (
    <EditPartner
      data={parseData({
        values: getRandomPartner(),
      })}
      editing={true}
      button="Update Partner"
      submitting="Updating Partner..."
    />
  ),
};
