import type { CSSProperties } from "react";

// Пайплайн-лоадер в духе tessl.io: задача → реализация → ревью → исправление →
// повторное ревью → merge. CSS-only, бесконечная декоративная анимация;
// при prefers-reduced-motion статична (правило в globals.css).
// НЕ стеклянный блок: плотная панель с сеткой (требование владельца).
// Шаги приходят пропом из page.tsx (выборка словаря ru/en).

type Step = { name: string; note: string };

export function PipelineLoader({ steps, aria }: { steps: readonly Step[]; aria: string }) {
  return (
    <div
      className="pl"
      role="img"
      aria-label={aria}
    >
      <div className="pl__track" aria-hidden="true">
        <span className="pl__progress" />
      </div>
      <ol className="pl__steps">
        {steps.map((s, i) => (
          <li key={s.name} className="pl__step" style={{ "--pl-i": i } as CSSProperties}>
            <span className="pl__dot" aria-hidden="true" />
            <strong>{s.name}</strong>
            <em>{s.note}</em>
          </li>
        ))}
      </ol>
    </div>
  );
}
