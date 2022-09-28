export function atob(a: string) {
  if ("atob" in globalThis) return globalThis.atob(a);
  return Buffer.from(a, "base64").toString("binary");
}
export function btoa(b: string) {
  if ("btoa" in globalThis) return globalThis.btoa(b);
  return Buffer.from(b, "binary").toString("base64");
}
