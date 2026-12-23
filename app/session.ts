import { createHmac, timingSafeEqual } from "node:crypto";
export const name = "admin_session",
  day = 86400;
export function matches(a: string, b: string) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
function token(exp: number, key: string) {
  return (
    exp + "." + createHmac("sha256", key).update(String(exp)).digest("hex")
  );
}
export function expires(value: string, key: string) {
  const exp = Number(value.split(".")[0]);
  return Number.isSafeInteger(exp) && matches(value, token(exp, key)) ? exp : 0;
}
export function session(host: string, key: string) {
  const maxAge = 90 * day;
  return {
    name,
    value: token(Math.floor(Date.now() / 1000) + maxAge, key),
    maxAge,
    httpOnly: true,
    secure: !/^localhost(:\d+)?$/i.test(host),
    sameSite: "lax" as const,
    path: "/",
  };
}
