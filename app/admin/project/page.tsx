import { readFileSync } from "node:fs";
import Markdown from "react-markdown";
import { readDoc } from "../../docs";
export const dynamic = "force-dynamic";
function status() {
  try {
    const { ok, time } = JSON.parse(readFileSync(".check.json", "utf8"));
    return (
      <span className={ok ? "text-emerald-800" : "text-red-800"}>
        {ok ? "Пройдена" : "Ошибка"} · {new Date(time).toLocaleString("ru-RU")}
      </span>
    );
  } catch {
    return "Нет результата";
  }
}
export default function Project() {
  const journal = readDoc("journal");
  const decisions = journal
    .split("\n")
    .filter((line) => line.startsWith("## ") && line.includes("⚖️"));
  return (
    <div className="project-content">
      <header className="page-heading">
        <div>
          <h1>Проект</h1>
          <p>Спецификация и журнал решений</p>
        </div>
      </header>
      <p>Проверка · {status()}</p>
      <section>
        <h2>Решения</h2>
        <ul data-testid="decisions">
          {decisions.map((line) => (
            <li key={line}>{line.slice(3)}</li>
          ))}
        </ul>
      </section>
      <article>
        <Markdown
          components={{
            a: ({ href, children }) => (
              <a href={href === "journal.md" ? "#journal" : href}>{children}</a>
            ),
          }}
        >
          {readDoc("README")}
        </Markdown>
      </article>
      <article id="journal">
        <Markdown>{journal}</Markdown>
      </article>
    </div>
  );
}
