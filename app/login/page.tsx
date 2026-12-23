import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { matches, session } from "../session";
async function login(form: FormData) {
  "use server";
  const key = process.env.ADMIN_PASSWORD;
  const path = String(form.get("next"));
  const next = /^\/admin(?:[/?]|$)/.test(path) ? path : "/admin";
  if (!key || !matches(String(form.get("password")), key))
    redirect("/login?error=1&next=" + encodeURIComponent(next));
  const jar = await cookies();
  jar.set(session((await headers()).get("host") ?? "", key));
  redirect(next);
}
export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  return (
    <main className="max-w-sm">
      <h1>Вход в панель</h1>
      <form action={login}>
        <input type="hidden" name="next" value={params.next ?? "/admin"} />
        <label>
          Пароль
          <input
            required
            type="password"
            name="password"
            autoComplete="current-password"
          />
        </label>
        {params.error && <p role="alert">Неверный пароль</p>}
        <button>Войти</button>
      </form>
    </main>
  );
}
