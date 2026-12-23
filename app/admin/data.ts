export const isPublicDemo = process.env.NEXT_PUBLIC_PAGES_DEMO === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const periods = {
  week: {
    label: "7 дней",
    visits: 1420,
    views: 284500,
    published: 34,
    visitChange: "+18%",
    viewsChange: "+24%",
    values: [132, 155, 168, 187, 209, 249, 320],
    dates: [
      "17 дек",
      "18 дек",
      "19 дек",
      "20 дек",
      "21 дек",
      "22 дек",
      "23 дек",
    ],
    scale: 400,
    chartLabel: "Визиты по дням",
  },
  month: {
    label: "28 дней",
    visits: 4900,
    views: 978200,
    published: 112,
    visitChange: "+29%",
    viewsChange: "+32%",
    values: [950, 1210, 1320, 1420],
    dates: ["26 ноя", "3 дек", "10 дек", "17 дек"],
    scale: 1600,
    chartLabel: "Визиты по неделям",
  },
} as const;

export type Period = keyof typeof periods;

export const videos = [
  {
    id: "before-after",
    title: "До / после",
    description: "Показываем, как меняется рабочий процесс разработчика с ИИ.",
    image: `${basePath}/covers/before-after.webp`,
    views: 82000,
    retention: "59%",
    duration: "0:58",
    format: "До / после",
  },
  {
    id: "demo",
    title: "Демо за минуту",
    description: "Показываем процесс создания интерфейса и готовый результат.",
    image: `${basePath}/covers/demo.webp`,
    views: 54000,
    retention: "50%",
    duration: "0:46",
    format: "Демонстрация",
  },
  {
    id: "ai",
    title: "Мемы про ИИ",
    description: "Обычная ситуация в работе с ИИ через узнаваемый юмор.",
    image: `${basePath}/covers/ai.webp`,
    views: 31000,
    retention: "52%",
    duration: "0:49",
    format: "Мемы",
  },
] as const;

export const stages = [
  { title: "Сценарии", count: 5, description: "Подготовка текстов и хуков" },
  { title: "Монтаж", count: 3, description: "Сборка видео и субтитров" },
  { title: "Готово", count: 8, description: "Ролики готовы к проверке" },
  { title: "Публикация", count: 2, description: "В очереди на выход" },
] as const;

export const formats = [
  {
    name: "До / после",
    videos: 8,
    median: "42 тыс.",
    status: "Масштабирование",
  },
  {
    name: "Демонстрация",
    videos: 7,
    median: "19 тыс.",
    status: "Тестирование",
  },
  { name: "Мемы", videos: 10, median: "28 тыс.", status: "Наблюдение" },
] as const;

export function formatNumber(value: number) {
  return new Intl.NumberFormat("ru-RU").format(value);
}

export function formatViews(value: number) {
  return (
    new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 }).format(
      value / 1000,
    ) + " тыс."
  );
}
