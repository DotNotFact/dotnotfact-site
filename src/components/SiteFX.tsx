"use client";

// Эффекты сайта (владелец 15.12, пункты 2 и 11):
// 1) палитра шапки над стекло-блоками: когда парящий остров шапки наезжает на
//    стеклянный блок, блоки шапки получают более контрастную подложку, чтобы
//    текст и блоки не сливались;
// 2) капля воды в ссылках навигации следует за курсором (своя анимация, не вода);
// 3) рябь от точки клика на всех кнопках .btn (вход-выход анимации).
// Все слушатели пассивные, пересчёты - через rAF.

import { useEffect } from "react";

export function SiteFX() {
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const bar = document.querySelector<HTMLElement>(".bar");

    // 1) Палитра шапки: любой стекло-блок под полосой шапки -> контрастнее.
    let blocks: HTMLElement[] = [];
    const collect = () => {
      blocks = [...document.querySelectorAll<HTMLElement>(".glass, .card, .conveyor, .pl, .harness-panel, .faq")];
    };
    collect();
    let raf = 0;
    const check = () => {
      raf = 0;
      if (!bar) return;
      const band = bar.getBoundingClientRect().bottom;
      let over = false;
      for (const el of blocks) {
        const r = el.getBoundingClientRect();
        if (r.top < band && r.bottom > 0) {
          over = true;
          break;
        }
      }
      bar.classList.toggle("bar--over", over);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    const onResize = () => {
      collect();
      onScroll();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    check();

    // 2) Капля в навигации: позиция курсора пишется в --mx/--my ссылки.
    const nav = document.querySelector<HTMLElement>(".bar__nav");
    const onMove = (e: PointerEvent) => {
      const link = (e.target as HTMLElement).closest?.(".bar__nav a");
      if (!(link instanceof HTMLElement)) return;
      const r = link.getBoundingClientRect();
      link.style.setProperty("--mx", `${e.clientX - r.left}px`);
      link.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    nav?.addEventListener("pointermove", onMove, { passive: true });

    // 3) Рябь по клику на кнопках: круг от точки клика, гаснет за 0.65s.
    const onDown = (e: PointerEvent) => {
      if (motionQuery.matches) return;
      const btn = (e.target as HTMLElement).closest?.(".btn");
      if (!(btn instanceof HTMLElement)) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const s = document.createElement("span");
      s.className = "ripple";
      s.style.width = s.style.height = `${size}px`;
      s.style.left = `${e.clientX - r.left - size / 2}px`;
      s.style.top = `${e.clientY - r.top - size / 2}px`;
      btn.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    };
    document.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      nav?.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}