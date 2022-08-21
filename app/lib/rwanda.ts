import rwanda from "~/constants/rwanda.json";

// this module will export types and functions necessary to work with countries data
// rwanda is a country data from the json file
// it has the following structure:
// Record<Province,
//   Record<District,
//     Record<Sector,
//       Record<Cell,
//         Record<Village
// >>>

type Rwanda = typeof rwanda;
type Province = keyof Rwanda;
type District = keyof {
  [province in Province as keyof Rwanda[province]]: "hello";
}
type DistrictObj = {
  [province in Province as keyof Rwanda[province]]: Rwanda[province];
}

export const provinces = () => {
  return Object.keys(rwanda);
}

export const districts = (province: Province) => {
  return Object.keys(rwanda[province]);
}

export const sectors = (province: Province, district: District) => {
  return Object.keys((rwanda[province] as Record<District, any>)[district]);
}

export const cells = (province: Province, district: District, sector: string) => {
  return Object.keys((rwanda[province] as Record<District, any>)[district][sector]);
}

export const villages = (province: Province, district: District, sector: string, cell: string) => {
  return Object.keys((rwanda[province] as Record<District, any>)[district][sector][cell]);
}
