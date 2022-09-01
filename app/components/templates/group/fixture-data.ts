export { getRandomGroup } from "../member/fixture-data";

import { faker } from "@faker-js/faker";
import { v4 } from "uuid";
import {
  getCells,
  getDistricts,
  getProvinces,
  getSectors,
  getVillages,
} from "~/lib/rwanda";

const pickRandom = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const getRandomRwandaAddress = () => {
  const province = pickRandom(getProvinces());
  const district = pickRandom(getDistricts(province)!);
  const sector = pickRandom(getSectors(province, district)!);
  const cell = pickRandom(getCells(province, district, sector)!);
  const village = pickRandom(getVillages(province, district, sector, cell)!);

  return { province, district, sector, cell, village };
};

const getRandomExtAddress = () => {
  return {
    province: faker.address.state(),
    district: faker.address.county(),
    sector: faker.address.city(),
    cell: faker.address.streetName(),
    village: faker.address.street(),
  };
};

const getRandomAddress = () => {
  const country = Math.random() > 0.2 ? "Rwanda" : faker.address.country();

  return {
    country,
    ...(country === "Rwanda"
      ? getRandomRwandaAddress()
      : getRandomExtAddress()),
  };
};

const now = new Date().toISOString();

const baseProps = {
  created_at: now,
  updated_at: now,
  terminated_at: now,
  terminated_by_id: v4(),
};

export const getRandomFullGroup = () => {
  return {
    ...baseProps,
    ...getRandomAddress(),
    id: faker.datatype.number(),
    name: faker.company.name(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    terminated: faker.datatype.boolean(),
  };
};

export const dummyGroups = new Array(10)
  .fill("")
  .map(getRandomFullGroup);
