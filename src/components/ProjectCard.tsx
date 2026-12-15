"use client";

import { useRef, useState, type MouseEvent } from "react";
import { MiniPipeline, ProjectArt } from "@/components/ProjectArt";
import { useLang } from "@/i18n";
import type { Project } from "@/content";
import type { CSSVars } from "@/lib/style";

// Карточка проекта (владелец 15.12, пункт 8): обложка, роль, суть, теги;
// клик по карточке разворачивает подробности (тот же toggle-паттерн, что у
// directions/stack: повторный клик - закрыть). У personal-wiki - мини-пайплайн.
export function ProjectCard({ p, i }: { p: Project; i: number }) {
  const { ui } = useLang();
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });
  const back = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const id = `proj-${i}`;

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

  const toggleBody = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    hide();
  };

  const vars: CSSVars = { "--i": i % 2, "--cx": origin.x, "--cy": origin.y };

  return (
    <li
      className={`card card--project${open ? " is-open" : ""}`}
      data-reveal
      style={vars}
      onKeyDown={(e) => e.key === "Escape" && open && hide()}
    >
      <ProjectArt i={i} />
      <div>
        <h3>{p.name}</h3>
        <p className="card__role">{p.role}</p>
      </div>
      <p>{p.body}</p>
      <ul className="card__tags" aria-label="Технологии">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
        {p.pipeline && <MiniPipeline />}
        <li className="card__hint" aria-hidden="true">
          {ui.projectMore} <span>→</span>
        </li>
      </ul>

      <button
        ref={opener}
        type="button"
        className="card__open"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${ui.projectOpenAria}: ${p.name}`}
        onClick={show}
      />

      <div ref={back} id={id} className="card__back" inert={!open} onClick={toggleBody}>
        <p className="card__label">{ui.howLabel}</p>
        <p>{p.detail}</p>
        <div className="card__back-actions">
          <button type="button" className="btn btn--small btn--ghost" onClick={hide}>
            {ui.projectLess}
          </button>
        </div>
      </div>
    </li>
  );
}