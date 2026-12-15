"use client";

// Скролл-эффекты: (1) появление секций при прокрутке, (2) лёгкий параллакс
// декоративных слоёв, (3) чанковый скролл колесом - шаги по 48px (3rem)
// с ускорением и мягким замедлением в конце.
//
// Правила: при reduced-motion ничего не включается; внутри прокручиваемых
// областей (код, лента технологий) и при Ctrl+колесо (зум) событие не
// перехватывается; клавиатура и тач работают нативно.

import { useEffect } from "react";

const CHUNK = 48; // px: один шаг колеса = 3rem
const GLIDE_MS = 200; // длительность шага

export function ScrollFX() {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    const root = document.documentElement;
    root.classList.add("fx");

    // 1) Появление при скролле - ТОЛЬКО если браузер не умеет CSS scroll-driven
    //    (в globals.css уже есть animation-timeline: view()); иначе была бы двойная анимация.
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

    // 2) Параллакс: слой сдвигается от центра экрана, скорость - из data-parallax.
    const layers = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    let raf = 0;
    const parallax = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of layers) {
        const r = el.getBoundingClientRect();
        const speed = Number(el.dataset.parallax || "0.08");
        const shift = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.setProperty("--sy", `${shift.toFixed(1)}px`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(parallax);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    parallax();

    // 3) Чанковый скролл колесом с ease-out.
    let acc = 0;
    let glide = 0;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const glideTo = (delta: number) => {
      const start = performance.now();
      const from = window.scrollY;
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / GLIDE_MS);
        const eased = 1 - (1 - p) ** 3;
        window.scrollTo(0, from + delta * eased);
        glide = p < 1 ? requestAnimationFrame(step) : 0;
      };
      if (glide) cancelAnimationFrame(glide);
      glide = requestAnimationFrame(step);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // зум браузера не перехватываем
      const target = e.target as HTMLElement | null;
      if (target?.closest("pre, .tech__strip, [data-native-scroll]")) return;
      e.preventDefault();
      acc += e.deltaY;
      if (Math.abs(acc) >= CHUNK) {
        const dir = Math.sign(acc);
        acc -= dir * CHUNK;
        glideTo(dir * CHUNK);
      }
    };
    if (fine) window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (fine) window.removeEventListener("wheel", onWheel);
      if (raf) cancelAnimationFrame(raf);
      if (glide) cancelAnimationFrame(glide);
    };
  }, []);
  return null;
}
