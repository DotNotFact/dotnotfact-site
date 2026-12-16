"use client";

// Скролл-эффекты: (1) появление секций при прокрутке, (2) лёгкий параллакс
// декоративных слоёв, (3) плавная прокрутка колесом.
//
// Плавная прокрутка (переписана 15.12, владелец п.5: «скролл прерывисто,
// с лагами, не плавный»). Что изменилось против чанковой версии:
//   - колесо только меняет ЦЕЛЬ; позиция плавно догоняет её экспоненциальным
//     сглаживанием, независимым от частоты кадров: k = 1 - exp(-dt/TAU);
//   - квантизация по чанкам УБРАНА: именно она давала рваные прыжки по 48px;
//     ускорение и замедление теперь естественные свойства экспоненты;
//   - трекпад с инерцией работает так же: дельти складываются в цель, сглаживание
//     гасит микро-рывки;
//   - нативная прокрутка (скроллбар, клавиатура, тач) не перехватывается;
//     когда сглаживание не активно, цель синхронизируется с фактической позицией;
//   - prefers-reduced-motion слушается живо: колесо не перехватывается вовсе.
//
// Правила: внутри прокручиваемых областей (код, лента технологий) и при
// Ctrl+колесо (зум) событие не перехватывается.

import { useEffect } from "react";

export function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(pointer: fine)");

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
    let parallaxRaf = 0;
    const parallax = () => {
      parallaxRaf = 0;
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

    // ── 3) Плавная прокрутка: цель + экспоненциальное сглаживание.
    //
    // Фикс 16.12 (владелец: «быстро скроллишь — лагает и на месте остаётся»):
    // чистая экспонента с фиксированным TAU не успевает за быстрым колесом —
    // цель убегает вперёд, позиция отстаёт, и на тяжёлой странице (кадры
    // выпадают) прокрутка визуально встаёт. Два исправления:
    //   (a) MAX_LEAD — цель не может опережать позицию дальше порога: при
    //       быстром скролле позиция подтягивается жёстко, страница едет за
    //       колесом; при медленном — остаётся мягкое экспоненциальное скольжение;
    //   (b) параллакс троттлится до ~30 Гц (было: getBoundingClientRect по всем
    //       слоям каждый кадр через scroll-событие — главная причина выпадения
    //       кадров при прокрутке).
    const TAU = 0.085; // секунды: меньше - резче подход к цели, больше - мягкое скольжение
    const MAX_LEAD = 260; // px: макс. опережение цели над позицией при быстром скролле
    let target = window.scrollY;
    let pos = window.scrollY;
    let glide = 0;
    let last = 0;

    const maxScroll = () => Math.max(0, root.scrollHeight - window.innerHeight);

    const frame = (t: number) => {
      glide = 0;
      if (motionQuery.matches) return;
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016;
      last = t;
      const k = 1 - Math.exp(-dt / TAU);
      pos += (target - pos) * k;
      // Быстрый скролл: если цель убежала дальше MAX_LEAD, жёстко подтянуть
      // позицию, чтобы страница не отставала от колеса.
      const lead = target - pos;
      if (Math.abs(lead) > MAX_LEAD) {
        pos = target - Math.sign(lead) * MAX_LEAD;
      }
      if (Math.abs(target - pos) < 0.5) {
        pos = target;
        if (window.scrollY !== Math.round(pos)) window.scrollTo({ top: pos, behavior: "instant" });
        // Финальный параллакс после остановки сглаживания — в обход троттла,
        // иначе слои могут остаться чуть смещёнными (scroll-событий больше не будет).
        if (!parallaxRaf) parallaxRaf = requestAnimationFrame(parallax);
        return;
      }
      window.scrollTo({ top: pos, behavior: "instant" });
      glide = requestAnimationFrame(frame);
    };

    const startGlide = () => {
      if (!glide) {
        last = 0;
        glide = requestAnimationFrame(frame);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (motionQuery.matches || e.ctrlKey) return; // зум браузера не перехватываем
      const el = e.target as HTMLElement | null;
      if (el?.closest("pre, .tech__strip, [data-native-scroll]")) return;
      e.preventDefault();
      let d = e.deltaY;
      if (e.deltaMode === 1) d *= 16; // DOM_DELTA_LINE (Firefox)
      else if (e.deltaMode === 2) d *= window.innerHeight; // DOM_DELTA_PAGE
      // Простой: стартуем с фактической позиции, чтобы не было скачка.
      if (!glide) pos = window.scrollY;
      target = Math.min(Math.max(target + d, 0), maxScroll());
      startGlide();
    };

    // Нативная прокрутка (скроллбар, клавиатура, тач): синхронизируем цель,
    // когда сглаживание не активно, плюс пересчёт параллакса.
    // Параллакс троттлится до ~30 Гц: раньше он запускался на КАЖДОЕ scroll-
    // событие (а при прокрутке колесом scrollTo дёргает scroll каждый кадр),
    // и getBoundingClientRect по всем слоям ронял частоту кадров.
    let lastParallax = 0;
    const onScroll = () => {
      if (!glide) {
        target = window.scrollY;
        pos = window.scrollY;
      }
      const now = performance.now();
      if (!parallaxRaf && now - lastParallax > 33) {
        lastParallax = now;
        parallaxRaf = requestAnimationFrame(parallax);
      }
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

    syncWheel();
    parallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    motionQuery.addEventListener("change", syncWheel);
    fineQuery.addEventListener("change", syncWheel);

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      motionQuery.removeEventListener("change", syncWheel);
      fineQuery.removeEventListener("change", syncWheel);
      if (wheelOn) window.removeEventListener("wheel", onWheel);
      if (parallaxRaf) cancelAnimationFrame(parallaxRaf);
      if (glide) cancelAnimationFrame(glide);
    };
  }, []);
  return null;
}