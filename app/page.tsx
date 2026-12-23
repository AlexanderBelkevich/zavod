import Link from "next/link";
import { title } from "./docs";
export default function Home() {
  return (
    <main className="pt-[20vh]">
      <h1>{title()}</h1>
      <p>
        Здесь собраны спецификация проекта, журнал решений и результат последней
        проверки.
      </p>
      <Link href="/admin">Открыть панель →</Link>
    </main>
  );
}
