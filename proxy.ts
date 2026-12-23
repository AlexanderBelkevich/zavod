import { NextRequest, NextResponse } from "next/server";
import { name, day, expires, matches, session } from "./app/session";
export const config = { matcher: "/admin/:path*" };
export function proxy(req: NextRequest) {
  const key = process.env.ADMIN_PASSWORD;
  if (!key)
    return new NextResponse("закрыто: задай ADMIN_PASSWORD", { status: 401 });
  const auth = req.headers.get("authorization")?.match(/^Basic (.+)$/i);
  if (auth) {
    const decoded = Buffer.from(auth[1], "base64").toString();
    const colon = decoded.indexOf(":");
    if (colon >= 0 && matches(decoded.slice(colon + 1), key))
      return NextResponse.next();
  }
  const remaining =
    expires(req.cookies.get(name)?.value ?? "", key) - Date.now() / 1000;
  if (remaining > 0) {
    const res = NextResponse.next();
    if (remaining <= 30 * day)
      res.cookies.set(session(req.headers.get("host") ?? "", key));
    return res;
  }
  if (req.method !== "GET") return new NextResponse(null, { status: 401 });
  const url = new URL("/login", req.url);
  url.searchParams.set("next", req.nextUrl.pathname + req.nextUrl.search);
  return NextResponse.redirect(url);
}
