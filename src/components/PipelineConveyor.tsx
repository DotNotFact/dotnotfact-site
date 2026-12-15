// 3D-конвейер пайплайна: настоящая CSS-3D сцена (perspective + preserve-3d).
// Пол наклонён, блоки едут по ленте и остаются «стоящими» (контр-поворот),
// шлюз CI стоит вертикально. Не стекло (требование владельца): плотная панель.
// Движение - CSS; при reduced-motion блоки стоят на местах.
// Этапы приходят пропом из page.tsx (выборка словаря ru/en).
import type { CSSVars } from "@/lib/style";

const BLOCKS = 8;

type Stage = { title: string; body: string };

export function PipelineConveyor({ stages, aria }: { stages: readonly Stage[]; aria: string }) {
  return (
    <div className="conveyor" data-reveal>
      <div
        className="conv3d"
        role="img"
        aria-label={aria}
      >
        <div className="conv3d__scene" aria-hidden="true">
          <div className="conv3d__floor" />
          <div className="conv3d__belt" />
          {Array.from({ length: BLOCKS }, (_, i) => (
            <div
              key={i}
              className="conv3d__slot"
              style={{ "--d": `${i * -3}s`, "--x": `${4 + i * 12}%` } as CSSVars}
            >
              <div className="conv3d__block">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <i className="conv3d__led" />
              </div>
            </div>
          ))}
          <div className="conv3d__gate">
            <span>CI</span>
          </div>
        </div>
      </div>

      <ol className="conv-legend">
        {stages.map((s, i) => (
          <li key={s.title}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            <span className="conv-legend__title">{s.title}</span>
            <span className="conv-legend__body">{s.body}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
