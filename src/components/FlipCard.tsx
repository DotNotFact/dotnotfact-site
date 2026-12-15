"use client";

import { useRef, useState, type MouseEvent } from "react";
import { Icon } from "@/components/Icon";
import { useLang } from "@/i18n";
import type { Direction } from "@/content";
import type { CSSVars } from "@/lib/style";

// Карточка направления с обратной стороной: клик в любом месте открывает пример
// задачи и первый шаг. Обратная сторона раскрывается кругом от точки клика.
// Кнопка растянута на всю карточку - курсор «рука» там, где клик правда работает.
export function FlipCard({ d, i, tg }: { d: Direction; i: number; tg: string }) {
  const { ui } = useLang();
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });
  const back = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const id = `dir-${i}`;

  const show = (e: MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget.closest("li")?.getBoundingClientRect();
    // Клик с клавиатуры даёт detail = 0 (а не clientX/y = 0): тогда раскрываем из центра.
    if (card && e.detail > 0) setOrigin({ x: `${e.clientX - card.left}px`, y: `${e.clientY - card.top}px` });
    setOpen(true);
    requestAnimationFrame(() => back.current?.querySelector<HTMLElement>("a, button")?.focus());
  };

  const hide = () => {
    setOpen(false);
    opener.current?.focus();
  };

  // Повторный клик по блоку закрывает (владелец 15.12, пункт 8): клик по
  // действиям обратной стороны не считается кликом по блоку.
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
          <Icon name={d.icon} />
        </span>
        <h3>{d.title}</h3>
      </div>
      <p>{d.body}</p>
      <p className="card__result">{d.result}</p>
      <ul className="card__tags" aria-label="Технологии">
        {d.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
        <li className="card__hint" aria-hidden="true">
          {ui.hintExample} <span>→</span>
        </li>
      </ul>

      <button
        ref={opener}
        type="button"
        className="card__open"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${ui.exampleLabel}: ${d.title}`}
        onClick={show}
      />

      <div ref={back} id={id} className="card__back" inert={!open} onClick={toggleBody}>
        <p className="card__label">{ui.exampleLabel}</p>
        <p>{d.example}</p>
        <p className="card__label">{ui.firstStep}</p>
        <p>{d.start}</p>
        <div className="card__back-actions">
          <a className="btn btn--small" href={tg}>
            {ui.discuss}
          </a>
          <button type="button" className="btn btn--small btn--ghost" onClick={hide}>
            {ui.back}
          </button>
        </div>
      </div>
    </li>
  );
}
