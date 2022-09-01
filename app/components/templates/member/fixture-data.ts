import type { BaseGroup } from "./data";
import { faker } from "@faker-js/faker";
import { v4 } from "uuid";

export const dummyGroups: BaseGroup[] = [{
  id: 1,
  name: "Group 1",
  terminated: false,
}, {
  id: 2,
  name: "Group 2",
  terminated: false,
}, {
  id: 3,
  name: "Group 3",
  terminated: false,
}];

export const getRandomGroup = () =>
  dummyGroups[Math.floor(Math.random() * dummyGroups.length)];

const currDate = new Date().toISOString();

const baseProps = {
  terminated_by_id: "12",
  terminated_at: currDate,
  activated_at: currDate,
  activated_by_id: "12",
  created_at: currDate,
};

export const getRandomMember = (group: BaseGroup) => ({
  ...baseProps,
  id: v4(),
  names: faker.name.fullName(),
  phone: faker.phone.number(),
  email: faker.internet.email(),
  active: faker.datatype.boolean(),
  gender: faker.name.sex(),
  idcard: faker.datatype.number({ min: 10e16, max: 10e17 - 1 }),
  group_id: group.id,
  group: group,
  terminated: faker.datatype.boolean(),
});

export const dummyMembers = new Array(10)
  .fill("")
  .map(getRandomGroup)
  .map(getRandomMember);
