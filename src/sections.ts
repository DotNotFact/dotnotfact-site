// Данные новых секций (конвейер пайплайна и tech-slider).
// Отдельный модуль, чтобы не раздувать content.ts: здесь только то, что
// относится к двум новым секциям.

// Пайплайн разработки - этапы, которые реально были в этой сессии (не выдумка).
// У каждого этапа проверяемый результат: без него этап не считается пройденным.
export const pipelineStages = [
  { title: "Идея", body: "Слова владельца - начало, а не ТЗ." },
  { title: "Гриллинг", body: "Допрос по дереву решений, пока не ясны границы." },
  { title: "Спека", body: "Контракт: имена тестов, вне скоупа, DoD." },
  { title: "Тикеты", body: "Issue с блокировками; TODO - вид из issue." },
  { title: "Код", body: "Тонкий вертикальный срез; тест раньше кода." },
  { title: "Ревью", body: "Враждебный аудитор в своём контексте." },
  { title: "CI", body: "Гейты и диверсии: зелёное значит проверенное." },
  { title: "Слияние", body: "Очередь тестирует объединённый результат." },
] as const;

export type TechGroup = "frontend" | "backend" | "ai" | "infra";

export type Tech = {
  name: string;
  group: TechGroup;
  note: string;
};

// Стек - то, что реально использовалось в проектах (frontend, backend, ИИ, инфра).
export const techStack: Tech[] = [
  { name: "Next.js", group: "frontend", note: "лендинг и редактор Истока, этот сайт" },
  { name: "React", group: "frontend", note: "компоненты и состояние интерфейсов" },
  { name: "TypeScript", group: "frontend", note: "строгие типы во всех фронтах" },
  { name: "Rust", group: "backend", note: "ядро AIS (studio-rs), оболочка стойки Истока" },
  { name: "GPUI", group: "frontend", note: "нативное окно AIS на Rust" },
  { name: ".NET", group: "backend", note: "API Истока: 10 модулей, модульный монолит" },
  { name: "PostgreSQL", group: "backend", note: "база Истока, схема на модуль" },
  { name: "Redis", group: "infra", note: "очередь, лимиты, кэш" },
  { name: "Docker", group: "infra", note: "стенды, тесты, CI" },
  { name: "GitLab CI", group: "infra", note: "30 джоб, гейты, merge queue" },
  { name: "Playwright", group: "frontend", note: "сквозные браузерные проверки" },
  { name: "MCP", group: "ai", note: "инструменты агента" },
  { name: "ACP", group: "ai", note: "связка редактор - агент" },
  { name: "ComfyUI", group: "ai", note: "движок картинок, видео и 3D" },
  { name: "FLUX", group: "ai", note: "генерация изображений" },
  { name: "Z-Image", group: "ai", note: "быстрый фото-профиль" },
  { name: "LTX", group: "ai", note: "видео из картинки и текста" },
  { name: "Qwen", group: "ai", note: "локальный переписчик и LLM" },
  { name: "Whisper", group: "ai", note: "распознавание речи для озвучки" },
  { name: "Remotion", group: "ai", note: "моушн-ролики кодом" },
  { name: "Blender", group: "ai", note: "3D-сцены и постеры" },
  { name: "ffmpeg", group: "infra", note: "звук и видео" },
  { name: "pnpm", group: "infra", note: "пакеты: store в dev-cache, жёсткие ссылки" },
];

// Принципы: раскрывающиеся блоки (details) в стеклянной секции.
export type Principle = { title: string; body: string };

export const principles: Principle[] = [
  {
    title: "Доказательство вместо уверенности",
    body: "Готово говорит машина: тест, гейт или файл:строка. Без доказательства - гипотеза.",
  },
  {
    title: "Один факт - одно место",
    body: "Дубли расходятся молча. Копия без проверки - будущий рассинхрон, поэтому канон один, остальное ссылается.",
  },
  {
    title: "Контекст - дефицитный ресурс",
    body: "Короткие инструкции, узкое чтение, состояние в файлах: модель хуже работает на длинном контексте.",
  },
  {
    title: "Переиспользование прежде нового",
    body: "Сначала посмотри, что уже есть; новый модуль - только когда существующий не подходит по смыслу.",
  },
  {
    title: "Задача владеет issue",
    body: "Issue - источник статуса, TODO - генерируемый вид. Ветка живёт до слияния, потом удаляется.",
  },
  {
    title: "Слабые модели компенсируются харнесом",
    body: "Явные шаги, формат, разрешённое «не знаю» и проверки вместо надежды на догадку.",
  },
];
