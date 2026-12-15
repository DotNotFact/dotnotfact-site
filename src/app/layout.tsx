import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest, Unbounded } from "next/font/google";
import { hero, person } from "@/content";
import "./globals.css";
import "./glass.css";

const display = Unbounded({ variable: "--font-display", subsets: ["latin", "cyrillic"], weight: ["500", "700"] });
const body = Onest({ variable: "--font-body", subsets: ["latin", "cyrillic"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin", "cyrillic"] });

const title = `${person.name} - ${person.role}`;

// Картинка превью - для ссылки в Telegram и мессенджерах. Адрес полный: на Pages
// сайт живёт в подпапке, и относительный путь превью потерял бы её.
const og = { url: `${person.site}og.png`, width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title,
  description: hero.lead,
  applicationName: person.name,
  authors: [{ name: person.name, url: person.site }],
  creator: person.name,
  category: "technology",
  // Запросы, по которым заказчик ищет такого исполнителя (ru + en)
  keywords: [
    "AI-инженер",
    "Senior AI Engineer",
    "внедрение ИИ в бизнес",
    "RAG база знаний",
    "ИИ-агенты",
    "AI agents",
    "автоматизация n8n",
    "MCP-сервер",
    "MCP server",
    "чат-бот с ИИ",
    "AI chatbot",
    "YandexGPT",
    "GigaChat",
    "LangGraph",
    "full-stack разработчик",
    "ASP.NET Core",
    "Next.js",
    "фриланс разработчик ИИ",
    "AI engineer freelance",
  ],
  alternates: {
    canonical: person.site,
    // Языковые версии: ru - каноническая, en - та же страница с ?lang=en
    languages: { ru: person.site, en: `${person.site}?lang=en` },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  openGraph: {
    title,
    description: hero.lead,
    locale: "ru_RU",
    alternateLocale: ["en_US"],
    type: "website",
    url: person.site,
    images: [og],
  },
  twitter: { card: "summary_large_image", title, description: hero.lead, images: [og.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f4" },
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
  ],
};

// Анимации появления включаются в первом кадре отрисовки: если браузер кадры не
// рисует (фоновая вкладка, экономия энергии), класса нет и текст сразу на месте,
// а не висит невидимым в начале анимации. Кадр приходит до первого показа - без мигания.
// Там же применяется сохранённая тема (до первой отрисовки - без вспышки чужого цвета).
const motionFlag = `try{var t=localStorage.getItem('dnf-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){};if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(function(){document.documentElement.classList.add('motion')})`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
