import { test, expect } from "vitest";
import { NextRequest } from "next/server";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync } from "node:fs";
import { proxy } from "./proxy";
import Admin from "./app/admin/page";
import Project from "./app/admin/project/page";

test("Получение админки требует входа и сохраняет техническую панель", () => {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  const key = process.env.ADMIN_PASSWORD;
  expect(Boolean(key)).toBe(true);
  const authorization =
    "Basic " + Buffer.from("admin:" + key).toString("base64");

  for (const path of ["/admin", "/admin/project", "/admin/videos/demo"]) {
    const url = "http://localhost:3000" + path;
    const anon = proxy(new NextRequest(url));
    expect(anon.status).toBe(307);
    expect(anon.headers.get("location")).toBe(
      "http://localhost:3000/login?next=" + encodeURIComponent(path),
    );
    const response = proxy(
      new NextRequest(url, { headers: { authorization } }),
    );
    expect(response.headers.get("x-middleware-next")).toBe("1");
  }

  const overview = renderToStaticMarkup(Admin());
  expect(overview).toContain("Трафик из коротких видео");
  expect(overview).toContain("Автопилот не подключён");
  expect(overview).toContain("Демо-данные");
  expect(overview).toContain('href="/admin/videos/before-after"');

  const list = renderToStaticMarkup(Project()).match(
    /<ul data-testid="decisions">([\s\S]*?)<\/ul>/,
  )?.[1];
  expect(list).toContain("adopt-spec-driven-company");
  expect(list).toContain("zavod-admin-overview");
});
