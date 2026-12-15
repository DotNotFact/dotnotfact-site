// Кот для hero: дружелюбная векторная морда с характером.
// Довольные зажмуренные глаза, румянец, хвост виляет, глаза моргают (CSS).
// Временная иллюстрация вместо фото владельца.
export function Cat() {
  return (
    <svg viewBox="0 0 220 220" className="cat" role="img" aria-label="Кот">
      <defs>
        <linearGradient id="cat-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--surface-solid)" />
          <stop offset="1" stopColor="var(--bg)" />
        </linearGradient>
      </defs>

      {/* тень */}
      <ellipse cx="112" cy="201" rx="64" ry="9" fill="currentColor" opacity="0.14" />

      {/* хвост */}
      <g className="cat__tail">
        <path
          d="M158 168 q40 -12 26 -52"
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>

      {/* тело */}
      <path
        d="M56 196 q0 -52 54 -52 q54 0 54 52 z"
        fill="url(#cat-fur)"
        stroke="currentColor"
        strokeWidth="4"
      />

      {/* уши */}
      <path d="M64 78 L50 28 L96 54 Z" fill="var(--rust)" />
      <path d="M156 78 L170 28 L124 54 Z" fill="var(--rust)" />
      <path d="M68 70 L60 44 L86 58 Z" fill="var(--bg)" opacity="0.35" />
      <path d="M152 70 L160 44 L134 58 Z" fill="var(--bg)" opacity="0.35" />

      {/* голова */}
      <circle cx="110" cy="110" r="60" fill="url(#cat-fur)" stroke="currentColor" strokeWidth="4" />

      {/* глаза: довольные дуги; при моргании сжимаются */}
      <g className="cat__eyes" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M78 106 q10 -10 20 0" />
        <path d="M122 106 q10 -10 20 0" />
      </g>

      {/* румянец */}
      <circle cx="72" cy="124" r="9" fill="var(--rust)" opacity="0.18" />
      <circle cx="148" cy="124" r="9" fill="var(--rust)" opacity="0.18" />

      {/* нос и улыбка */}
      <path d="M103 120 h14 l-7 7 z" fill="var(--cs)" />
      <path
        d="M110 127 q-7 9 -14 2 M110 127 q7 9 14 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* усы */}
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.75">
        <path d="M36 112 L66 116" />
        <path d="M36 126 L66 124" />
        <path d="M184 112 L154 116" />
        <path d="M184 126 L154 124" />
      </g>

      {/* лапки */}
      <ellipse cx="86" cy="192" rx="14" ry="7" fill="url(#cat-fur)" stroke="currentColor" strokeWidth="3" />
      <ellipse cx="134" cy="192" rx="14" ry="7" fill="url(#cat-fur)" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
