import { test, expect } from "vitest";
import { NextRequest } from "next/server";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync } from "node:fs";
import { proxy } from "./proxy";
import Admin from "./app/admin/page";
test("Панель требует входа и показывает первое решение после Basic", () => {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  const key = process.env.ADMIN_PASSWORD;
  expect(Boolean(key)).toBe(true);
  const url = "http://localhost:3000/admin";
  const anon = proxy(new NextRequest(url));
  expect(anon.status).toBe(307);
  expect(anon.headers.get("location")).toBe(
    "http://localhost:3000/login?next=%2Fadmin",
  );
  const authorization =
    "Basic " + Buffer.from("admin:" + key).toString("base64");
  const response = proxy(new NextRequest(url, { headers: { authorization } }));
  expect(response.headers.get("x-middleware-next")).toBe("1");
  const list = renderToStaticMarkup(Admin()).match(
    /<ul data-testid="decisions">([\s\S]*?)<\/ul>/,
  )?.[1];
  expect(list).toContain("adopt-spec-driven-company");
});
