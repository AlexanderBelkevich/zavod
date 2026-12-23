import { NextResponse } from "next/server";
import { name } from "../session";
export function GET(req: Request) {
  const res = NextResponse.redirect(new URL("/", req.url));
  res.cookies.delete(name);
  return res;
}
