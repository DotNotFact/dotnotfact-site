// Конвейер пайплайна: задача едет по стадии от идеи до слияния.
// Не стекло (по требованию владельца): плотная панель с сеткой, как в студии.
// Движение - CSS (чисто, без JS); при reduced-motion блоки стоят на местах.
import { pipelineStages } from "@/sections";

const BLOCKS = 8;
const STAGE_X = (i: number) => 70 + i * 120;

export function PipelineConveyor() {
  return (
    <div className="conveyor" data-reveal>
      <svg viewBox="0 0 1060 250" role="img" aria-label="Пайплайн разработки: от идеи до слияния">
        {/* сетка фона */}
        <g className="conveyor__grid" aria-hidden="true">
          {Array.from({ length: 27 }, (_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="250" />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="1060" y2={i * 50} />
          ))}
        </g>

        {/* подписи стадий + выноски к рельсам */}
        {pipelineStages.map((s, i) => (
          <g key={s.title} className="conveyor__stage">
            <text x={STAGE_X(i)} y="42" className="conveyor__title">
              {String(i + 1).padStart(2, "0")} {s.title}
            </text>
            <line x1={STAGE_X(i)} y1="54" x2={STAGE_X(i)} y2="150" />
            <circle cx={STAGE_X(i)} cy="150" r="2.5" />
          </g>
        ))}

        {/* рельсы */}
        <line x1="0" y1="162" x2="1060" y2="162" className="conveyor__rail" />
        <line x1="0" y1="216" x2="1060" y2="216" className="conveyor__rail" />
        <g className="conveyor__belt" aria-hidden="true">
          {Array.from({ length: 53 }, (_, i) => (
            <line key={i} x1={i * 20} y1="162" x2={i * 20 + 10} y2="216" />
          ))}
        </g>

        {/* едущие блоки-задачи */}
        {Array.from({ length: BLOCKS }, (_, i) => (
          <g
            key={i}
            className="conveyor__block"
            style={{ animationDelay: `${i * -3}s` }}
            aria-hidden="true"
          >
            <rect x="0" y="168" width="76" height="42" rx="4" />
            <text x="38" y="194" textAnchor="middle">
              {String(i + 1).padStart(2, "0")}
            </text>
            <rect x="6" y="174" width="10" height="4" className="conveyor__led" />
          </g>
        ))}

        {/* шлюз в середине: отметка прохождения */}
        <g className="conveyor__gate">
          <line x1="530" y1="140" x2="530" y2="238" />
          <line x1="542" y1="140" x2="542" y2="238" />
          <path d="M536 128 l10 10 -10 10 -10 -10 z" />
        </g>
      </svg>
      <p className="conveyor__legend">
        <span className="conveyor__dot" aria-hidden="true" /> Каждый этап сдаётся только с проверяемым
        результатом: тест, гейт или `файл:строка`.
      </p>
    </div>
  );
}
