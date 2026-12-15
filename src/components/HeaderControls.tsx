"use client";

// Органы управления шапки (владелец 15.12, пункт 10): переключатель темы
// light/dark и переключатель языка ru/en. Тема запоминается в localStorage
// (скрипт в layout.tsx применяет её до первой отрисовки - без мигания).

import { useEffect, useState } from "react";
import { useLang } from "@/i18n";

type Theme = "light" | "dark";

export function HeaderControls() {
  const { lang, setLang, ui } = useLang();
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    const eff: Theme =
      attr === "light" || attr === "dark"
        ? attr
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setTheme(eff);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("dnf-theme", next);
    } catch {
      // без хранилища тема просто не запомнится
    }
    setTheme(next);
  };

  return (
    <div className="bar__block bar__controls">
      <button
        type="button"
        className="bar__ctrl"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? ui.themeToLight : ui.themeToDark}
      >
        {theme === "dark" ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path
              d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
      <button
        type="button"
        className="bar__ctrl bar__ctrl--lang"
        onClick={() => setLang(lang === "ru" ? "en" : "ru")}
        aria-label={ui.langSwitch}
      >
        {lang === "ru" ? "EN" : "RU"}
      </button>
    </div>
  );
}