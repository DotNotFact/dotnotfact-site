// Знак «Суть»: терминальные скобки </> + нейронный узел.
// Rust-акцент слева, AI-бирюза справа, узел C#-цветом. Без ФИО: это марка, не подпись.
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M20 18 L8 32 L20 46" fill="none" stroke="var(--rust)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 18 L56 32 L44 46" fill="none" stroke="var(--ai)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 16 L28 48" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="32" r="4.5" fill="var(--cs)" />
    </svg>
  );
}
