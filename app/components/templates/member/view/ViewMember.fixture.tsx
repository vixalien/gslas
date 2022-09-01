import { MemberPage } from ".";
import { getRandomGroup, getRandomMember } from "../fixture-data";

export default <MemberPage member={getRandomMember(getRandomGroup())} />;
