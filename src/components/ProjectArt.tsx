// Векторные обложки проектов (владелец 15.12, пункт 8: «можно фото добавить и
// как-то обыграть»). Настоящих скриншотов репозиториев под рукой нет, поэтому
// - фирменная векторная графика на токенах палитры: одна на проект, узнаваемая,
// живёт в обеих темах и не тянет сетевые загрузки. Индекс = порядок в projects.

import type { CSSVars } from "@/lib/style";

export function ProjectArt({ i }: { i: number }) {
  switch (i) {
    case 0: // Исток: ключ и круги воды
      return (
        <svg className="project__art" viewBox="0 0 320 120" aria-hidden="true">
          <ellipse cx="160" cy="86" rx="120" ry="18" fill="none" stroke="var(--accent)" strokeOpacity="0.25" />
          <ellipse cx="160" cy="86" rx="84" ry="13" fill="none" stroke="var(--accent)" strokeOpacity="0.4" />
          <ellipse cx="160" cy="86" rx="48" ry="8" fill="none" stroke="var(--accent)" strokeOpacity="0.6" />
          <path d="M160 18c10 14 16 22 16 31a16 16 0 1 1-32 0c0-9 6-17 16-31z" fill="var(--ai)" opacity="0.85" />
          <circle cx="154" cy="52" r="4" fill="#fff" opacity="0.7" />
          <path d="M40 30h36M244 30h36" stroke="var(--cs)" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 1: // AIS: чип студии с пинами и ядром
      return (
        <svg className="project__art" viewBox="0 0 320 120" aria-hidden="true">
          <rect x="110" y="24" width="100" height="72" rx="10" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
          <rect x="132" y="44" width="56" height="32" rx="6" fill="var(--accent)" opacity="0.2" />
          <circle cx="160" cy="60" r="7" fill="var(--ai)" />
          <path
            d="M122 24v-10M142 24v-10M162 24v-10M182 24v-10M198 24v-10M122 96v10M142 96v10M162 96v10M182 96v10M198 96v10M110 38h-12M110 60h-12M110 82h-12M210 38h12M210 60h12M210 82h12"
            stroke="var(--cs)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path d="M36 60h48M236 60h48" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="3 6" />
        </svg>
      );
    case 2: // personal-wiki: дерево знаний
      return (
        <svg className="project__art" viewBox="0 0 320 120" aria-hidden="true">
          <path d="M160 100V56M160 56l-44-24M160 56l44-24M160 56v-32" stroke="var(--accent)" strokeWidth="2" opacity="0.55" fill="none" />
          <circle cx="160" cy="100" r="7" fill="var(--accent)" />
          <circle cx="116" cy="32" r="6" fill="var(--ai)" />
          <circle cx="204" cy="32" r="6" fill="var(--cs)" />
          <circle cx="160" cy="24" r="6" fill="var(--accent)" />
          <path d="M40 96h60M220 96h60" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="52" cy="40" r="3" fill="var(--ai)" opacity="0.6" />
          <circle cx="268" cy="48" r="3" fill="var(--accent)" opacity="0.6" />
        </svg>
      );
    case 3: // istok-pack: слои пакета
      return (
        <svg className="project__art" viewBox="0 0 320 120" aria-hidden="true">
          <path d="M160 16l84 24-84 24-84-24z" fill="var(--accent)" opacity="0.85" />
          <path d="M76 60l84 24 84-24" fill="none" stroke="var(--ai)" strokeWidth="2.5" opacity="0.8" />
          <path d="M76 78l84 24 84-24" fill="none" stroke="var(--cs)" strokeWidth="2.5" opacity="0.6" />
          <path d="M36 30h24M260 30h24" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default: // Курс: ступени вверх
      return (
        <svg className="project__art" viewBox="0 0 320 120" aria-hidden="true">
          <path d="M60 100h44V76h44V52h44V28h44" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="236" cy="28" r="6" fill="var(--ai)" />
          <path d="M236 22v-12l14 5-14 5z" fill="var(--cs)" />
          <path d="M40 100h240" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="82" cy="88" r="3" fill="var(--accent)" opacity="0.5" />
          <circle cx="126" cy="64" r="3" fill="var(--accent)" opacity="0.6" />
          <circle cx="170" cy="40" r="3" fill="var(--accent)" opacity="0.7" />
        </svg>
      );
  }
}

// Мини-пайплайн personal-wiki: задача -> скилл -> verify -> релиз (владелец
// 15.12, пункт 8: «тут можно анимацию пайплайна сделать»). CSS-only,
// декоративный: смысл продублирован текстом карточки, поэтому aria-hidden.
// Корень - li: стоит внутри ul.card__tags.
export function MiniPipeline() {
  return (
    <li className="minipl" aria-hidden="true">
      {[0, 1, 2, 3].map((d) => (
        <span key={d} className="minipl__dot" style={{ "--i": d } as CSSVars} />
      ))}
      <span className="minipl__line" />
    </li>
  );
}