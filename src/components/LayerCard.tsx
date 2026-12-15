"use client";

import { useRef, useState, type MouseEvent } from "react";
import { Icon } from "@/components/Icon";
import { useLang } from "@/i18n";
import type { Layer } from "@/content";
import type { CSSVars } from "@/lib/style";

// Карточка слоя (#stack) тем же toggle-паттерном, что #directions (владелец
// 15.12, пункты 8-9): клик по блоку - доп инфа, ПОВТОРНЫЙ клик по блоку -
// закрыть (кнопка «Назад» остаётся, но не обязательна). Обратная сторона
// раскрывается кругом от точки клика.
export function LayerCard({ l, i }: { l: Layer; i: number }) {
  const { ui } = useLang();
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });
  const back = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const id = `layer-${i}`;

  const show = (e: MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget.closest("li")?.getBoundingClientRect();
    if (card && e.detail > 0) setOrigin({ x: `${e.clientX - card.left}px`, y: `${e.clientY - card.top}px` });
    setOpen(true);
    requestAnimationFrame(() => back.current?.querySelector<HTMLElement>("button")?.focus());
  };

  const hide = () => {
    setOpen(false);
    opener.current?.focus();
  };

  // Повторный клик по блоку закрывает (владелец 15.12): клик по действиям
  // не считается кликом по блоку.
  const toggleBody = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    hide();
  };

  const vars: CSSVars = { "--i": i % 2, "--cx": origin.x, "--cy": origin.y };

  return (
    <li
      className={`card card--direction${open ? " is-open" : ""}`}
      data-reveal
      style={vars}
      onKeyDown={(e) => e.key === "Escape" && open && hide()}
    >
      <div className="card__head">
        <span className="card__icon">
          <Icon name={l.icon} />
        </span>
        <h3>{l.title}</h3>
      </div>
      <p>{l.body}</p>
      <ul className="card__tags" aria-label="Технологии">
        <li className="card__hint" aria-hidden="true">
          {ui.hintHow} <span>→</span>
        </li>
      </ul>

      <button
        ref={opener}
        type="button"
        className="card__open"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${ui.howLabel}: ${l.title}`}
        onClick={show}
      />

      <div ref={back} id={id} className="card__back" inert={!open} onClick={toggleBody}>
        <p className="card__label">{ui.howLabel}</p>
        <p>{l.detail}</p>
        <ul className="card__tags" aria-label="Технологии">
          {l.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="card__back-actions">
          <button type="button" className="btn btn--small btn--ghost" onClick={hide}>
            {ui.back}
          </button>
        </div>
      </div>
    </li>
  );
}
