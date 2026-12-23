"use client";

import { useState } from "react";
import Link from "next/link";
import {
  type Period,
  periods,
  formatNumber,
  formatViews,
  stages,
  videos,
} from "../data";
import { Icon } from "./icons";
import { VideoCard } from "./video-card";

function TrendChart({ period }: { period: Period }) {
  const data = periods[period];
  const width = 900;
  const height = 152;
  const points = data.values.map((value, index) => ({
    x: (index / (data.values.length - 1)) * (width - 8) + 4,
    y: height - (value / data.scale) * height,
  }));
  const line = points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x},${point.y}`;
    const previous = points[index - 1];
    const mid = (previous.x + point.x) / 2;
    return (
      path + ` C ${mid},${previous.y} ${mid},${point.y} ${point.x},${point.y}`
    );
  }, "");
  const area = `${line} L ${points.at(-1)?.x},${height} L ${points[0].x},${height} Z`;
  const ticks = Array.from(
    { length: 5 },
    (_, i) => data.scale - (i * data.scale) / 4,
  );

  return (
    <figure
      className="trend-chart"
      aria-label={`${data.chartLabel}: ${data.dates.map((date, index) => `${date} — ${data.values[index]}`).join(", ")}`}
    >
      <div className="chart-body" aria-hidden="true">
        <div className="chart-axis">
          {ticks.map((tick) => (
            <span key={tick}>{formatNumber(tick)}</span>
          ))}
        </div>
        <div className="chart-content">
          <div className="chart-plot">
            {ticks.map((tick) => (
              <div
                key={tick}
                className="chart-rule"
                style={{ top: `${100 - (tick / data.scale) * 100}%` }}
              />
            ))}
            <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
              <path d={area} fill="var(--factory-accent-soft)" opacity=".8" />
              <path
                d={line}
                fill="none"
                stroke="var(--factory-accent)"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <div className="chart-dates">
            {data.dates.map((date) => (
              <span key={date}>{date}</span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

export function Overview() {
  const [period, setPeriod] = useState<Period>("week");
  const data = periods[period];
  return (
    <div className="overview">
      <header className="page-heading">
        <div>
          <h1>Обзор</h1>
          <p>
            23 декабря, среда <span className="heading-separator">·</span>{" "}
            Демо-данные
          </p>
        </div>
        <div className="overview-controls">
          <span className="autopilot-status">
            <span className="status-dot" /> Автопилот не подключён
          </span>
          <label className="period-control">
            <span className="sr-only">Период статистики</span>
            <select
              value={period}
              onChange={(event) => setPeriod(event.target.value as Period)}
            >
              {Object.entries(periods).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
            <Icon name="chevron" size={16} />
          </label>
        </div>
      </header>

      <section
        className="factory-panel analytics-panel"
        aria-label="Статистика трафика"
      >
        <div className="metrics-grid">
          <div className="metric">
            <span className="metric-label">Визиты на сайт</span>
            <div className="metric-value">
              <strong>{formatNumber(data.visits)}</strong>
              <span className="metric-change">{data.visitChange}</span>
            </div>
          </div>
          <div className="metric">
            <span className="metric-label">Просмотры</span>
            <div className="metric-value">
              <strong>{formatViews(data.views)}</strong>
              <span className="metric-change">{data.viewsChange}</span>
            </div>
          </div>
          <div className="metric">
            <span className="metric-label">Опубликовано</span>
            <div className="metric-value">
              <strong>{data.published}</strong>
              <span className="metric-note">за период</span>
            </div>
          </div>
        </div>
        <div className="chart-heading">
          <h2>Трафик из коротких видео</h2>
          <span className="chart-key">
            <span /> Instagram
          </span>
        </div>
        <TrendChart period={period} />
      </section>

      <div className="overview-bottom">
        <section
          className="factory-panel best-panel"
          aria-label="Лучшие ролики"
        >
          <div className="panel-heading">
            <div>
              <h2>Лучшие ролики</h2>
              <p>По просмотрам</p>
            </div>
            <Link href="/admin/videos" className="subtle-link">
              Все ролики <Icon name="arrow" size={17} />
            </Link>
          </div>
          <div className="video-grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>

        <section
          className="factory-panel production-panel"
          aria-label="Сейчас в работе"
        >
          <div className="panel-heading">
            <h2>Сейчас в работе</h2>
            <Link
              href="/admin/production"
              aria-label="Перейти к производству"
              className="icon-link"
            >
              <Icon name="arrow" size={18} />
            </Link>
          </div>
          <ol className="pipeline">
            {stages.map((stage, index) => (
              <li key={stage.title}>
                <span
                  className={`stage-number ${index === 2 ? "stage-ready" : ""}`}
                >
                  {index + 1}
                </span>
                <span>{stage.title}</span>
                <strong>{stage.count}</strong>
              </li>
            ))}
          </ol>
          <div className="next-publication">
            <span>Следующая публикация</span>
            <strong>Сегодня, 18:30</strong>
          </div>
        </section>
      </div>

      <section
        className="factory-panel decision-panel"
        aria-label="Последнее решение системы"
      >
        <span className="decision-icon">
          <Icon name="sparkle" size={22} />
        </span>
        <strong>Решение системы</strong>
        <p>Увеличиваем выпуск формата «До / после»</p>
        <Link className="subtle-link" href="/admin/experiments">
          Подробнее <Icon name="arrow" size={17} />
        </Link>
      </section>
    </div>
  );
}
