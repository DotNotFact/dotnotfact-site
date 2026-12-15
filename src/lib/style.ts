import type { CSSProperties } from "react";

/** CSS-переменные в `style`: обычный `CSSProperties` их не знает, а каст `as` теряет проверку. */
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

/** Порядковый номер для стаггер-задержки появления (`--i`). */
export const order = (i: number): CSSVars => ({ "--i": i });
