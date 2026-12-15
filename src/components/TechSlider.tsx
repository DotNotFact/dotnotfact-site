"use client";

// Tech-slider (владелец 15.12, пункт 11): сверху змейка слов по центру, снизу
// бесконечная лента технологий и практик (~100). Клик по объекту ленты
// ОСТАНАВЛИВАЕТ ленту и открывает popup с описанием технологии; Esc/клик мимо
// закрывают. При reduced-motion лента статична и прокручивается вручную.

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n";
import type { Tech } from "@/sections";

// Стек приходит пропом из page.tsx: там выбирается словарь ru/en, чтобы лента
// переключалась языком вместе со страницей.
export function TechSlider({ techStack }: { techStack: Tech[] }) {
  const { ui } = useLang();
  const [open, setOpen] = useState<Tech | null>(null);
  const [paused, setPaused] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(null);
    setPaused(false);
  };

  // Esc закрывает popup; фокус уходит на кнопку закрытия.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const chips = (dup: boolean) =>
    techStack.map((t) => (
      <button
        key={`${dup ? "d" : "o"}-${t.name}`}
        type="button"
        className={`tech__chip tech__chip--${t.group}`}
        aria-hidden={dup || undefined}
        tabIndex={dup ? -1 : undefined}
        onClick={() => {
          setPaused(true);
          setOpen(t);
        }}
      >
        {t.name}
      </button>
    ));

  return (
    <div className="tech" data-reveal>
      <div className="tech__wave" aria-hidden="true">
        {ui.wave.map((w, i) => (
          <span key={w} style={{ animationDelay: `${i * -0.9}s` }}>
            {w}
          </span>
        ))}
      </div>

      <div
        className={`tech__strip${paused ? " is-paused" : ""}`}
        aria-label={ui.stripAria}
      >
        <div className="tech__marquee">
          {chips(false)}
          {chips(true)}
        </div>
      </div>

      {open && (
        <div className="tech__popup-backdrop" onClick={close}>
          <div
            className="tech__popup glass"
            role="dialog"
            aria-modal="true"
            aria-label={open.name}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="tech__popup-close"
              aria-label={ui.close}
              onClick={close}
            >
              ×
            </button>
            <strong className={`tech__name tech__name--${open.group}`}>{open.name}</strong>
            <span className="tech__group">{ui.groups[open.group]}</span>
            <p>{open.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
