import Link from "next/link";
import { title } from "./docs";
export default function Home() {
  return (
    <main className="pt-[20vh]">
      <h1>{title()}</h1>
      <p>
        «Завод» — производство коротких видео для продвижения vibecoding.tech.
      </p>
      <Link href="/admin">Открыть панель →</Link>
    </main>
  );
}
