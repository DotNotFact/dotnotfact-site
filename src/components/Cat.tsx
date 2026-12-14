// Кот для hero: минимальная линия, уши и нос - rust, контур - цвет текста.
// Временная иллюстрация вместо фото владельца (потом меняется на снимок).
export function Cat() {
  return (
    <svg viewBox="0 0 220 220" className="cat" role="img" aria-label="Кот">
      <ellipse cx="110" cy="200" rx="60" ry="8" fill="currentColor" opacity="0.12" />
      <path d="M62 78 L48 32 L88 58 Z" fill="var(--rust)" opacity="0.9" />
      <path d="M158 78 L172 32 L132 58 Z" fill="var(--rust)" opacity="0.9" />
      <circle cx="110" cy="112" r="62" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="88" cy="104" r="5" fill="currentColor" />
      <circle cx="132" cy="104" r="5" fill="currentColor" />
      <path d="M104 122 L110 128 L116 122" fill="none" stroke="var(--cs)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M110 128 L110 138" stroke="var(--cs)" strokeWidth="3" strokeLinecap="round" />
      <path d="M92 138 Q110 150 128 138" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.8">
        <path d="M40 116 L68 120" />
        <path d="M40 128 L68 128" />
        <path d="M180 116 L152 120" />
        <path d="M180 128 L152 128" />
      </g>
      <path d="M60 170 Q110 190 160 170" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
