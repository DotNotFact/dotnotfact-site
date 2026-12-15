"use client";

// Tech-slider: сверху волна коротких слов, снизу лента технологий.
// Выбранная технология раскрывается карточкой (aria-live). Волна - CSS,
// при reduced-motion стоит на месте. Группы красятся акцентами палитры.

import { useState } from "react";
import { techStack, type Tech } from "@/sections";

const WAVE = ["агенты", "харнес", "evals", "доказательства"];

const GROUP_WORD: Record<Tech["group"], string> = {
  frontend: "фронтенд",
  backend: "бэкенд",
  ai: "ИИ",
  infra: "инфраструктура",
};

export function TechSlider() {
  const [active, setActive] = useState(0);
  const tech = techStack[active];

  return (
    <div className="tech" data-reveal>
      <div className="tech__wave" aria-hidden="true">
        {WAVE.map((w, i) => (
          <span key={w} style={{ animationDelay: `${i * -0.9}s` }}>
            {w}
          </span>
        ))}
      </div>

      <div className="tech__strip" role="tablist" aria-label="Технологии">
        {techStack.map((t, i) => (
          <button
            key={t.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`tech__chip tech__chip--${t.group}`}
            onClick={() => setActive(i)}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="tech__detail glass" aria-live="polite">
        <strong className={`tech__name tech__name--${tech.group}`}>{tech.name}</strong>
        <span className="tech__group">{GROUP_WORD[tech.group]}</span>
        <p>{tech.note}</p>
      </div>
    </div>
  );
}
