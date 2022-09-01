import rwanda from "~/constants/rwanda.json";

type Rwanda = typeof rwanda;

export const getProvinces = () => {
  return Object.keys(rwanda);
};

export const isProvince = (province?: string) => {
  if (!province) return false;
  return getProvinces().includes(province) ?? false;
};

export const getDistricts = (province?: string) => {
  if (!isProvince(province)) return null;
  const obj = rwanda[province as keyof Rwanda];
  return obj ? Object.keys(obj) : null;
};

export const isDistrict = (province?: string, district?: string) => {
  if (!province || !district) return false;
  return getDistricts(province)?.includes(district) ?? false;
};

export const getSectors = (province?: string, district?: string) => {
  if (!isDistrict(province, district)) return null;
  const obj = (rwanda as any)[province!][district!];
  return obj ? Object.keys(obj) : null;
};

export const isSector = (
  province?: string,
  district?: string,
  sector?: string,
) => {
  if (!province || !district || !sector) return false;
  return getSectors(province, district)?.includes(sector) ?? false;
};

export const getCells = (
  province?: string,
  district?: string,
  sector?: string,
) => {
  if (!isSector(province, district, sector)) return null;
  const obj = (rwanda as any)[province!][district!][sector!];
  return obj ? Object.keys(obj) : null;
};

export const isCell = (
  province?: string,
  district?: string,
  sector?: string,
  cell?: string,
) => {
  if (!province || !district || !sector || !cell) return false;
  return getCells(province, district, sector)?.includes(cell) ?? false;
};

export const getVillages = (
  province?: string,
  district?: string,
  sector?: string,
  cell?: string,
) => {
  if (!isCell(province, district, sector, cell)) return null;
  const obj = (rwanda as any)[province!][district!][sector!][cell!] as string[];
  return obj ?? null;
};

export const isVillage = (
  province?: string,
  district?: string,
  sector?: string,
  cell?: string,
  village?: string,
) => {
  if (!province || !district || !sector || !cell || !village) return false;
  return getVillages(province, district, sector, cell)?.includes(village) ??
    false;
};
