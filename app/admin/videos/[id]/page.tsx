import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatNumber, videos } from "../../data";
import { Icon } from "../../components/icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return videos.map(({ id }) => ({ id }));
}

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const video = videos.find((candidate) => candidate.id === id);
  if (!video) notFound();

  return (
    <div className="factory-detail">
      <Link href="/admin/videos" className="subtle-link back-link">
        <Icon name="arrow" size={18} /> Все ролики
      </Link>
      <header className="page-heading">
        <div>
          <h1>{video.title}</h1>
          <p>{video.format} · Instagram</p>
        </div>
        <span className="demo-label">Демонстрационный режим</span>
      </header>
      <div className="video-detail-grid">
        <div className="video-detail-cover">
          <Image
            src={video.image}
            alt={`Демонстрационная обложка: ${video.title}`}
            fill
            sizes="(max-width: 720px) 90vw, 360px"
          />
        </div>
        <section className="factory-panel video-detail-description">
          <span className="text-tag">Пример ролика</span>
          <h2>{video.title}</h2>
          <p>{video.description}</p>
          <dl>
            <div>
              <dt>Просмотры</dt>
              <dd>{formatNumber(video.views)}</dd>
            </div>
            <div>
              <dt>Удержание</dt>
              <dd>{video.retention}</dd>
            </div>
            <div>
              <dt>Хронометраж</dt>
              <dd>{video.duration}</dd>
            </div>
          </dl>
          <p className="muted-text">
            Видеозапись ещё не создана. Обложка и показатели используются для
            демонстрации интерфейса.
          </p>
        </section>
      </div>
    </div>
  );
}
