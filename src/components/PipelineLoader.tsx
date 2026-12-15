import type { CSSProperties } from "react";

// Пайплайн-лоадер в духе tessl.io: задача → реализация → ревью → исправление →
// повторное ревью → merge. CSS-only, бесконечная декоративная анимация;
// при prefers-reduced-motion статична (правило в globals.css).
// НЕ стеклянный блок: плотная панель с сеткой (требование владельца).

const STEPS = [
  { name: "Задача", note: "цель и критерий готовности" },
  { name: "Реализация", note: "агент пишет код" },
  { name: "Ревью", note: "второй агент смотрит" },
  { name: "Исправление", note: "замечания закрываются" },
  { name: "Повторное ревью", note: "проверка исправлений" },
  { name: "Merge", note: "гейты зелёные - в main" },
];

export function PipelineLoader() {
  return (
    <div
      className="pl"
      role="img"
      aria-label="Пайплайн: задача реализуется агентом, проходит ревью и исправления, после одобрения мержится в main"
    >
      <div className="pl__track" aria-hidden="true">
        <span className="pl__progress" />
      </div>
      <ol className="pl__steps">
        {STEPS.map((s, i) => (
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
