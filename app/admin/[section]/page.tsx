import Link from "next/link";
import { notFound } from "next/navigation";
import { formats, stages, videos, isPublicDemo } from "../data";
import { Icon } from "../components/icons";
import { VideoCard } from "../components/video-card";

const sections = {
  references: {
    title: "Референсы",
    description: "Источники вдохновения для новых форматов",
  },
  formats: {
    title: "Форматы",
    description: "Повторяемые рецепты выпуска роликов",
  },
  production: {
    title: "Производство",
    description: "Этапы подготовки коротких видео",
  },
  publications: {
    title: "Публикации",
    description: "Очередь выхода в социальных сетях",
  },
  experiments: {
    title: "Эксперименты",
    description: "Гипотезы и решения системы",
  },
  videos: { title: "Ролики", description: "Библиотека коротких видео" },
  settings: {
    title: "Настройки",
    description: "Подключения и состояние автоматизации",
  },
} as const;

type Section = keyof typeof sections;

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

function SectionContent({ section }: { section: Section }) {
  switch (section) {
    case "references":
      return (
        <section className="factory-panel empty-state">
          <div className="empty-icon">
            <Icon name="image" size={26} />
          </div>
          <h2>Библиотека пока пуста</h2>
          <p>
            Здесь появятся референсы успешных роликов после того, как будут
            предоставлены источники.
          </p>
        </section>
      );
    case "formats":
      return (
        <section className="factory-panel table-panel">
          <h2>Форматы для проверки</h2>
          <div className="table-scroll">
            <table className="factory-table">
              <thead>
                <tr>
                  <th>Формат</th>
                  <th>Роликов</th>
                  <th>Медиана просмотров</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                {formats.map((format) => (
                  <tr key={format.name}>
                    <td>
                      <strong>{format.name}</strong>
                    </td>
                    <td>{format.videos}</td>
                    <td>{format.median}</td>
                    <td>
                      <span className="text-tag">{format.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      );
    case "production":
      return (
        <div className="stage-grid">
          {stages.map((stage) => (
            <section key={stage.title} className="factory-panel stage-card">
              <span className="muted-text">{stage.title}</span>
              <strong>{stage.count}</strong>
              <p>{stage.description}</p>
            </section>
          ))}
        </div>
      );
    case "publications":
      return (
        <section className="factory-panel table-panel">
          <div className="panel-heading">
            <h2>23 декабря</h2>
            <span className="text-tag">Instagram</span>
          </div>
          <div className="publication-row">
            <span>18:30</span>
            <strong>До / после</strong>
            <span className="text-tag">В очереди · демо</span>
          </div>
          <div className="publication-row">
            <span>20:00</span>
            <strong>Демо за минуту</strong>
            <span className="text-tag">В очереди · демо</span>
          </div>
        </section>
      );
    case "experiments":
      return (
        <section className="factory-panel experiment-panel">
          <span className="text-tag">Пример гипотезы</span>
          <h2>Увеличиваем выпуск формата «До / после»</h2>
          <p>
            Предполагаем, что демонстрация результата в первые секунды поможет
            удержать внимание и привести больше посетителей на сайт. Сравним с
            текущим вступлением на серии похожих роликов.
          </p>
          <div className="experiment-options">
            <div>
              <span>Вариант A</span>
              <strong>Вопрос в начале</strong>
            </div>
            <div>
              <span>Вариант B</span>
              <strong>Результат сразу</strong>
            </div>
          </div>
          <p className="muted-text">
            Для проверки гипотезы нужны данные реальных публикаций.
          </p>
        </section>
      );
    case "videos":
      return (
        <section className="factory-panel library-panel">
          <div className="video-grid library-grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      );
    case "settings":
      return (
        <section className="factory-panel table-panel">
          <h2>Подключения</h2>
          {["Instagram", "Аналитика сайта", "Автопилот"].map((item) => (
            <div className="connection-row" key={item}>
              <strong>{item}</strong>
              <span className="text-tag">Не подключено</span>
            </div>
          ))}
          {!isPublicDemo && (
            <Link className="subtle-link" href="/admin/project">
              Документация проекта <Icon name="arrow" size={17} />
            </Link>
          )}
        </section>
      );
  }
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  const key = section as Section;
  const { title, description } = sections[key];
  return (
    <div className="factory-detail">
      <header className="page-heading">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <span className="demo-label">Демонстрационный режим</span>
      </header>
      <SectionContent section={key} />
    </div>
  );
}
