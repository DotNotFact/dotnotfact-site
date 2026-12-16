"use client";

// Языковой слой сайта (владелец 15.12, пункт 10): ru/en переключается в шапке,
// запоминается в localStorage, учитывается ?lang= и язык браузера. Контент
// секций живёт в content.ts / content-en.ts и sections.ts / sections-en.ts;
// здесь - только служебные строки интерфейса (кнопки, подсказки, aria).

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "ru" | "en";

const ruDict = {
    navAria: "Разделы",
    write: "Написать",
    themeToLight: "Включить светлую тему",
    themeToDark: "Включить тёмную тему",
    langSwitch: "Switch to English",
    heroDiscuss: "Обсудить проект",
    manifestoNote: "процесс > демо: критерии, гейты и логи вместо «поверьте мне»",
    directionsH: "Что я строю",
    stackH: "Как я строю ИИ-системы",
    stackLead: "Шесть слоёв. За каждый отвечает инженер, а не фреймворк.",
    pipelineH: "Как проходит задача",
    pipelineLead: "Харнес, а не магия: у каждого этапа проверяемый результат.",
    techH: "Чем работаю",
    techLead: "Инструменты под задачу; выбор - по замеру, а не по моде.",
    principlesH: "Принципы",
    principlesLead: "Шесть правил, по которым принимаются решения - открой любое.",
    practiceH: "Как я принимаю решения",
    practiceLead: "У каждого решения есть цена. Я называю её заранее.",
    projectsH: "Проекты",
    projectsLead: "Код в репозиториях, а не в скриншотах: системы, которые я содержу.",
    faqH: "Частые вопросы",
    ctaWrite: "Написать в Telegram",
    ctaMail: "Написать на почту",
    footMade: "сделано на своём харнесе",
    harnessAgent: "Всё это вместе = агент, чьи шаги проверяемы: у каждого этапа есть критерий, лог и цена.",
    exampleLabel: "Пример задачи",
    firstStep: "Первый шаг",
    discuss: "Обсудить",
    back: "Назад",
    hintExample: "Пример задачи",
    howLabel: "Как устроено",
    hintHow: "Как устроено",
    close: "Закрыть",
    projectMore: "Подробнее",
    projectLess: "Свернуть",
    projectOpenAria: "Подробнее о проекте",
    wikiPipelineAria: "Пайплайн personal-wiki: задача, скилл, verify, релиз",
    wave: ["агенты", "харнес", "evals", "доказательства", "очереди"],
    groups: { frontend: "фронтенд", backend: "бэкенд", ai: "ИИ", infra: "инфраструктура", process: "практика" },
    stripAria: "Технологии и практики: бесконечная лента; клик открывает описание",
    loaderSteps: [
      { name: "Задача", note: "цель и критерий готовности" },
      { name: "Реализация", note: "агент пишет код" },
      { name: "Ревью", note: "второй агент смотрит" },
      { name: "Исправление", note: "замечания закрываются" },
      { name: "Повторное ревью", note: "проверка исправлений" },
      { name: "Merge", note: "гейты зелёные - в main" },
    ],
    loaderAria: "Пайплайн: задача реализуется агентом, проходит ревью и исправления, после одобрения мержится в main",
    conveyorAria: "Трёхмерный конвейер пайплайна разработки: блоки задач едут по ленте через шлюз проверки",
    navTopAria: "Наверх",
    packagesH: "Как работаем",
    packagesLead: "Пакетами, а не почасово: вы платите за результат, а не за мои часы.",
};

export type UI = typeof ruDict;

const enDict: UI = {
    navAria: "Sections",
    write: "Message me",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    langSwitch: "Переключить на русский",
    heroDiscuss: "Discuss a project",
    manifestoNote: "process > demo: criteria, gates and logs instead of “trust me”",
    directionsH: "What I build",
    stackH: "How I build AI systems",
    stackLead: "Six layers. An engineer owns each one, not a framework.",
    pipelineH: "How a task flows",
    pipelineLead: "Harness, not magic: every stage has a verifiable result.",
    techH: "What I work with",
    techLead: "Tools fit the task; choices are made by measurement, not fashion.",
    principlesH: "Principles",
    principlesLead: "Six rules behind every decision - open any of them.",
    practiceH: "How I make decisions",
    practiceLead: "Every decision has a price. I name it upfront.",
    projectsH: "Projects",
    projectsLead: "Code in repositories, not screenshots: systems I maintain.",
    faqH: "FAQ",
    ctaWrite: "Message on Telegram",
    ctaMail: "Email me",
    footMade: "built on my own harness",
    harnessAgent: "All of this together = an agent whose steps are verifiable: every stage has a criterion, a log and a price.",
    exampleLabel: "Task example",
    firstStep: "First step",
    discuss: "Discuss",
    back: "Back",
    hintExample: "Task example",
    howLabel: "How it works",
    hintHow: "How it works",
    close: "Close",
    projectMore: "Details",
    projectLess: "Collapse",
    projectOpenAria: "Project details",
    wikiPipelineAria: "personal-wiki pipeline: task, skill, verify, release",
    wave: ["agents", "harness", "evals", "evidence", "queues"],
    groups: { frontend: "frontend", backend: "backend", ai: "AI", infra: "infra", process: "practice" },
    stripAria: "Technologies and practices: infinite strip; click opens a description",
    loaderSteps: [
      { name: "Task", note: "goal and definition of done" },
      { name: "Build", note: "the agent writes code" },
      { name: "Review", note: "a second agent looks" },
      { name: "Fix", note: "findings get closed" },
      { name: "Re-review", note: "fixes are verified" },
      { name: "Merge", note: "gates green - into main" },
    ],
    loaderAria: "Pipeline: the agent builds the task, goes through review and fixes, merges into main after approval",
    conveyorAria: "3D development pipeline conveyor: task blocks ride the belt through the check gate",
    navTopAria: "Back to top",
    packagesH: "How we work",
    packagesLead: "In packages, not hourly: you pay for the result, not for my hours.",
};

export const uiDict: Record<Lang, UI> = { ru: ruDict, en: enDict };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; ui: UI };

export const LangContext = createContext<Ctx>({ lang: "ru", setLang: () => {}, ui: uiDict.ru });

export const useLang = () => useContext(LangContext);

// Язык - внешний стор: ?lang= > сохранённый > язык браузера > ru. Читаем его
// через useSyncExternalStore (серверный снимок "ru" совпадает с SSR-разметкой),
// а не через setState внутри эффекта. Ручное переключение пишет localStorage и
// гасит ?lang= (иначе URL перебивал бы выбор пользователя при каждом рендере).
const LANG_EVENT = "dnf-lang-change";

function getLangSnapshot(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "ru") return q;
    const saved = localStorage.getItem("dnf-lang");
    if (saved === "en" || saved === "ru") return saved;
    if (navigator.language && !navigator.language.toLowerCase().startsWith("ru")) return "en";
  } catch {
    // приватный режим и т.п. - остаётся ru
  }
  return "ru";
}

function subscribeLang(onStoreChange: () => void): () => void {
  window.addEventListener(LANG_EVENT, onStoreChange);
  return () => window.removeEventListener(LANG_EVENT, onStoreChange);
}

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribeLang, getLangSnapshot, () => "ru");

  // <html lang> держим в синхроне с выбранным языком (внешняя система - эффект).
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    try {
      localStorage.setItem("dnf-lang", l);
    } catch {
      // без хранилища язык просто не запомнится
    }
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        window.history.replaceState(null, "", url.toString());
      }
    } catch {
      // без истории URL остаётся как есть
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  };

  return <LangContext.Provider value={{ lang, setLang, ui: uiDict[lang] }}>{children}</LangContext.Provider>;
}