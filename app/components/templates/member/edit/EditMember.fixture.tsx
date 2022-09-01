import { parseData } from "~/lib/data";
import { EditMember } from ".";

import { dummyGroups, getRandomGroup, getRandomMember } from "../fixture-data";

const randomGroup = dummyGroups[Math.floor(Math.random() * dummyGroups.length)];

export default {
  Create: (
    <EditMember
      groups={dummyGroups}
    />
  ),
  Edit: (
    <EditMember
      groups={dummyGroups}
      data={parseData({
        values: getRandomMember(randomGroup),
      })}
      editing={true}
      button="Update Member"
      submitting="Updating Member..."
    />
  ),
};
