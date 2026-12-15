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

export type TechGroup = "frontend" | "backend" | "ai" | "infra" | "process";

export type Tech = {
  name: string;
  group: TechGroup;
  note: string;
};

// Стек и практики - то, что реально использовалось в проектах владельца
// (frontend, backend, ИИ, инфра) + процессы/практики харнеса (process).
// Составлено по md-файлам пакета и wiki (ревью-цикл 15.12, пункт 11 владельца:
// «+-20 мало, нужно +-100 технологий и практик»).
export const techStack: Tech[] = [
  // frontend
  { name: "Next.js", group: "frontend", note: "лендинг и редактор Истока, этот сайт" },
  { name: "React", group: "frontend", note: "компоненты и состояние интерфейсов" },
  { name: "TypeScript", group: "frontend", note: "строгие типы во всех фронтах" },
  { name: "GPUI", group: "frontend", note: "нативное окно AIS на Rust" },
  { name: "Playwright", group: "frontend", note: "сквозные браузерные проверки" },
  { name: "HTML", group: "frontend", note: "семантика и доступность разметки" },
  { name: "CSS", group: "frontend", note: "Grid/Flex, токены, стекло, анимации" },
  { name: "SVG", group: "frontend", note: "иконки, схемы и конвейеры вектором" },
  // backend
  { name: "Rust", group: "backend", note: "ядро AIS (studio-rs), оболочка стойки Истока" },
  { name: ".NET", group: "backend", note: "API Истока: 10 модулей, модульный монолит" },
  { name: "ASP.NET Core", group: "backend", note: "эндпоинты и контракты API Истока" },
  { name: "C#", group: "backend", note: "домен и сервисный слой Истока" },
  { name: "PostgreSQL", group: "backend", note: "база Истока, схема на модуль" },
  { name: "pgvector", group: "backend", note: "векторный индекс поверх Postgres" },
  { name: "Qdrant", group: "backend", note: "векторное хранилище для RAG" },
  { name: "Redis", group: "infra", note: "очередь, лимиты, кэш" },
  { name: "RabbitMQ", group: "backend", note: "очереди долгих задач" },
  { name: "Node.js", group: "backend", note: "скрипты и тулы пакета" },
  { name: "Python", group: "backend", note: "индексы, замеры, тулы пакета" },
  { name: "REST", group: "backend", note: "контракты API между слоями" },
  { name: "Webhooks", group: "backend", note: "события между системами" },
  // ai
  { name: "MCP", group: "ai", note: "инструменты агента" },
  { name: "ACP", group: "ai", note: "связка редактор - агент" },
  { name: "ComfyUI", group: "ai", note: "движок картинок, видео и 3D" },
  { name: "FLUX", group: "ai", note: "генерация изображений" },
  { name: "Z-Image", group: "ai", note: "быстрый фото-профиль" },
  { name: "LTX", group: "ai", note: "видео из картинки и текста" },
  { name: "Kling", group: "ai", note: "видео 4.0: эталонные моушн-ролики" },
  { name: "Qwen", group: "ai", note: "локальный переписчик и LLM" },
  { name: "Llama", group: "ai", note: "локальные модели для приватных данных" },
  { name: "Claude", group: "ai", note: "сильные API для сложных шагов" },
  { name: "GPT", group: "ai", note: "внешние API для качества текста" },
  { name: "Gemini", group: "ai", note: "внешние API и мультимодальность" },
  { name: "YandexGPT", group: "ai", note: "российские API для данных в РФ" },
  { name: "GigaChat", group: "ai", note: "российские API для данных в РФ" },
  { name: "Whisper", group: "ai", note: "распознавание речи для озвучки" },
  { name: "Remotion", group: "ai", note: "моушн-ролики кодом" },
  { name: "Blender", group: "ai", note: "3D-сцены и постеры" },
  { name: "LangGraph", group: "ai", note: "агенты с состоянием и цепочки" },
  { name: "Semantic Kernel", group: "ai", note: "оркестрация моделей" },
  { name: "Pydantic AI", group: "ai", note: "типизированные агенты" },
  { name: "Claude Agent SDK", group: "ai", note: "агентные циклы и инструменты" },
  { name: "n8n", group: "ai", note: "автоматизация процессов с моделью" },
  { name: "Ollama", group: "ai", note: "локальный запуск моделей" },
  { name: "LoRA", group: "ai", note: "адаптеры под задачу на 16 ГБ VRAM" },
  { name: "QLoRA", group: "ai", note: "квантованные адаптеры дообучения" },
  { name: "RAGAS", group: "ai", note: "метрики качества RAG" },
  { name: "Langfuse", group: "ai", note: "трассировка вызовов и расходы" },
  { name: "Guardrails", group: "ai", note: "ограничения и валидация ответов" },
  { name: "RAG", group: "ai", note: "поиск по базе знаний с цитатами" },
  { name: "эмбеддинги", group: "ai", note: "векторное представление текстов" },
  { name: "реранкер", group: "ai", note: "пересортировка выдачи поиска" },
  { name: "OCR", group: "ai", note: "разбор сканов и PDF" },
  { name: "TTS", group: "ai", note: "озвучка: движки и лицензии" },
  // infra
  { name: "Docker", group: "infra", note: "стенды, тесты, CI" },
  { name: "Docker Compose", group: "infra", note: "compose-стенды студий" },
  { name: "GitLab CI", group: "infra", note: "30 джоб, гейты, merge queue" },
  { name: "GitHub Actions", group: "infra", note: "CI публичных репозиториев" },
  { name: "Git", group: "infra", note: "история, ветки, merge train" },
  { name: "Linux", group: "infra", note: "серверы и стенды" },
  { name: "Windows", group: "infra", note: "рабочая среда и замеры железа" },
  { name: "PowerShell", group: "infra", note: "гейты и тулы студии" },
  { name: "Bash", group: "infra", note: "команды-инструменты вместо чтения" },
  { name: "ffmpeg", group: "infra", note: "звук и видео" },
  { name: "pnpm", group: "infra", note: "пакеты: store в dev-cache, жёсткие ссылки" },
  { name: "SSH", group: "infra", note: "доступ к стендам и серверам" },
  // process (практики харнеса)
  { name: "Evals / золотой набор", group: "process", note: "качество меряется прогоном, не демо" },
  { name: "held-out", group: "process", note: "часть кейса отдельно от набора" },
  { name: "диверсии", group: "process", note: "гейт краснеет на намеренной поломке" },
  { name: "merge queue", group: "process", note: "очередь тестирует объединённый результат" },
  { name: "CI-ярусы T0-T3", group: "process", note: "быстрые гейты первыми" },
  { name: "TDD", group: "process", note: "тест раньше кода для логики" },
  { name: "контрактные тесты", group: "process", note: "границы клиент-сервер проверяются" },
  { name: "адверсарное ревью", group: "process", note: "второй проход проверяет первый" },
  { name: "визуальная петля", group: "process", note: "снимок до/после любой правки UI" },
  { name: "один факт - одно место", group: "process", note: "дубли расходятся молча" },
  { name: "контекст-бюджет", group: "process", note: "умная зона ~100K, состояние в файлах" },
  { name: "бюджет задачи", group: "process", note: "время/токены/деньги до старта" },
  { name: "трассировка", group: "process", note: "каждый вызов виден и стоит денег" },
  { name: "PII-редакция", group: "process", note: "персональные данные маскируются" },
  { name: "защита от injection", group: "process", note: "чужой контент - данные, не инструкции" },
  { name: "песочница / наименьшие права", group: "process", note: "агенту только нужные операции" },
  { name: "RSI-петля", group: "process", note: "самоулучшение с архивом версий" },
  { name: "handoff", group: "process", note: "самодостаточная передача контекста" },
  { name: "proof-of-work", group: "process", note: "артефакт вместо обещания" },
  { name: "дизайн-токены", group: "process", note: "ни одного магического значения" },
  { name: "a11y AA", group: "process", note: "контраст, фокус, reduced-motion" },
  { name: "performance-бюджет", group: "process", note: "LCP и кадры замеряются" },
  { name: "адаптив 375/768/1280", group: "process", note: "канонические ширины вёрстки" },
  { name: "reduced-motion", group: "process", note: "уважение системной настройки" },
  { name: "issue-first", group: "process", note: "без issue нет ветки" },
  { name: "branch hygiene", group: "process", note: "ветка живёт до слияния" },
  { name: "merge train", group: "process", note: "локальный поезд MR без remote" },
  { name: "TODO-вид из issue", group: "process", note: "генерируемый вид, не источник" },
  { name: "claims-check", group: "process", note: "гейт правды в доках" },
  { name: "md-читатель", group: "process", note: "index.html с поиском и темами" },
  { name: "книга знаний", group: "process", note: "конспекты источников в wiki" },
  { name: "wiki home repo", group: "process", note: "домашний репозиторий знаний" },
  { name: "evals на скилл", group: "process", note: "у каждого скилла свой набор" },
  { name: "junction-канон", group: "process", note: "одна физическая копия скиллов" },
  { name: "pre-commit хуки", group: "process", note: "fmt/clippy до коммита" },
  { name: "verify-гейты", group: "process", note: "детерминированные проверки студии" },
  { name: "selftest", group: "process", note: "самопроверка окружения" },
  { name: "e2e-phase7", group: "process", note: "сквозные проверки студии" },
  { name: "deny/routes/kb/hygiene/status-гейты", group: "process", note: "дополнительные гейты verify" },
  { name: "код-ревью", group: "process", note: "чужой код читается по слоям" },
  { name: "спека / DoD", group: "process", note: "критерий готовности до кода" },
  { name: "гриллинг", group: "process", note: "допрос по дереву решений" },
  { name: "тонкий вертикальный срез", group: "process", note: "маленький полный путь фичи" },
  { name: "реестр решений", group: "process", note: "decisions.md: цена и обоснование" },
  { name: "журнал сессии", group: "process", note: "ledger: что решено и почему" },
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
