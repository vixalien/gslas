import { faker } from "@faker-js/faker";
import { v4 } from "uuid";

const currDate = new Date().toISOString();

const baseProps = {
  terminated_by_id: "12",
  terminated_at: currDate,
  activated_at: currDate,
  activated_by_id: "12",
  created_at: currDate,
};

export const getRandomSupervisor = () => ({
  ...baseProps,
  id: v4(),
  names: faker.name.fullName(),
  phone: faker.phone.number(),
  email: faker.internet.email(),
  active: faker.datatype.boolean(),
  gender: faker.name.sex(),
  idcard: faker.datatype.number({ min: 10e16, max: 10e17 - 1 }),
  terminated: faker.datatype.boolean(),
});

export const dummySupervisors = new Array(10)
  .fill("")
  .map(getRandomSupervisor);
