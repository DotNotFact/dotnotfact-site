"use client";

// Скролл-эффекты: (1) появление секций при прокрутке, (2) лёгкий параллакс
// декоративных слоёв, (3) чанковый скролл колесом.
//
// Чанковый скролл (переписан 15.12, пять багов старой версии закрыты):
//   - цель (target) квантуется по шагу --scroll-step (rem из токенов, ~48px);
//   - фактическая позиция плавно идёт к цели с ease-out (подход к цели,
//     ускорение в начале и замедление в конце);
//   - программный scrollTo идёт с behavior:"instant" - конфликта с
//     html{scroll-behavior:smooth} нет (smooth остался только для якорей);
//   - каждое колесо потребляется полностью: deltaMode (линии/страницы Firefox)
//     пересчитан в px;
//   - смена направления сбрасывает цель с текущей позиции - «призрачного
//     остатка» в накопителе больше нет;
//   - prefers-reduced-motion слушается ЖИВО: при смене настройки колесо
//     перестаёт перехватываться немедленно.
//
// Правила: внутри прокручиваемых областей (код, лента технологий) и при
// Ctrl+колесо (зум) событие не перехватывается; клавиатура и тач работают нативно.

import { useEffect } from "react";

export function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(pointer: fine)");

    // Шаг чанка из CSS-токена --scroll-step (rem); запасной вариант 48px.
    const readStep = (): number => {
      const v = getComputedStyle(root).getPropertyValue("--scroll-step").trim();
      if (!v) return 48;
      const n = Number.parseFloat(v);
      if (Number.isNaN(n)) return 48;
      if (v.endsWith("rem")) {
        const fontSize = Number.parseFloat(getComputedStyle(root).fontSize);
        return n * (Number.isNaN(fontSize) ? 16 : fontSize);
      }
      return n;
    };
    let step = readStep();

    // ── 1) Появление при скролле - ТОЛЬКО если браузер не умеет CSS scroll-driven
    //    (в globals.css уже есть animation-timeline: view()); иначе двойная анимация.
    let io: IntersectionObserver | null = null;
    if (!CSS.supports("animation-timeline: view()")) {
      root.classList.add("reveal-js");
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
      );
      document.querySelectorAll("[data-reveal]").forEach((el) => io?.observe(el));
    }

    // ── 2) Параллакс: слой сдвигается от центра экрана, скорость из data-parallax.
    const layers = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    let raf = 0;
    const parallax = () => {
      raf = 0;
      if (motionQuery.matches) {
        for (const el of layers) el.style.setProperty("--sy", "0px");
        return;
      }
      const vh = window.innerHeight;
      for (const el of layers) {
        const r = el.getBoundingClientRect();
        const speed = Number(el.dataset.parallax || "0.08");
        const shift = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.setProperty("--sy", `${shift.toFixed(1)}px`);
      }
    };

    // ── 3) Чанковый скролл колесом.
    let target = window.scrollY;
    let glide = 0;

    const maxScroll = () =>
      Math.max(0, root.scrollHeight - window.innerHeight);

    const animate = () => {
      glide = 0;
      if (motionQuery.matches) return;
      const from = window.scrollY; // источник истины - фактическая позиция
      const diff = target - from;
      if (Math.abs(diff) < 1) {
        if (from !== target) window.scrollTo({ top: target, behavior: "instant" });
        return;
      }
      // Подход к цели: большая доля пути в первых кадрах, хвост - мягкое торможение.
      const next = from + diff * 0.18;
      window.scrollTo({ top: next, behavior: "instant" });
      glide = requestAnimationFrame(animate);
    };

    const startGlide = () => {
      if (!glide) glide = requestAnimationFrame(animate);
    };

    const onWheel = (e: WheelEvent) => {
      if (motionQuery.matches || e.ctrlKey) return; // зум браузера не перехватываем
      const el = e.target as HTMLElement | null;
      if (el?.closest("pre, .tech__strip, [data-native-scroll]")) return;
      e.preventDefault();
      let d = e.deltaY;
      if (e.deltaMode === 1) d *= 16; // DOM_DELTA_LINE (Firefox)
      else if (e.deltaMode === 2) d *= window.innerHeight; // DOM_DELTA_PAGE
      // Смена направления: цель сбрасывается с текущей позиции (без остатка).
      if (glide && Math.sign(d) !== Math.sign(target - window.scrollY)) {
        target = window.scrollY;
      }
      target = Math.min(Math.max(target + d, 0), maxScroll());
      // Квантование по чанкам: цель всегда кратна шагу.
      target = Math.round(target / step) * step;
      startGlide();
    };

    // Нативная прокрутка (скроллбар, клавиатура, тач): синхронизируем цель,
    // когда glide не активен, плюс пересчёт параллакса.
    const onScroll = () => {
      if (!glide) target = window.scrollY;
      if (!raf) raf = requestAnimationFrame(parallax);
    };

    let wheelOn = false;
    const syncWheel = () => {
      const want = fineQuery.matches && !motionQuery.matches;
      if (want === wheelOn) return;
      wheelOn = want;
      if (want) window.addEventListener("wheel", onWheel, { passive: false });
      else window.removeEventListener("wheel", onWheel);
      if (!want && glide) {
        cancelAnimationFrame(glide);
        glide = 0;
      }
    };

    const onResize = () => {
      step = readStep();
    };

    syncWheel();
    parallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    motionQuery.addEventListener("change", syncWheel);
    fineQuery.addEventListener("change", syncWheel);

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", syncWheel);
      fineQuery.removeEventListener("change", syncWheel);
      if (wheelOn) window.removeEventListener("wheel", onWheel);
      if (raf) cancelAnimationFrame(raf);
      if (glide) cancelAnimationFrame(glide);
    };
  }, []);
  return null;
}
