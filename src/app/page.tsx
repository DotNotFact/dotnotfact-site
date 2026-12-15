"use client";

// Главная страница. Владелец 15.12, пункты 1-11: роль на английском, вода на
// всех кнопках и стекло-блоках, палитра шапки над стеклом, плавный скролл,
// проекты с обложками и пайплайном, темы light/dark и язык ru/en, минимум
// лишних кнопок - клик по элементам и разные анимации входа-выхода.

import { Cat } from "@/components/Cat";
import { FlipCard } from "@/components/FlipCard";
import { HeaderControls } from "@/components/HeaderControls";
import { LayerCard } from "@/components/LayerCard";
import { Logo } from "@/components/Logo";
import { Motion } from "@/components/Motion";
import { PipelineConveyor } from "@/components/PipelineConveyor";
import { PipelineLoader } from "@/components/PipelineLoader";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollFX } from "@/components/ScrollFX";
import { SiteFX } from "@/components/SiteFX";
import { TechSlider } from "@/components/TechSlider";
import { LangProvider, useLang } from "@/i18n";
import * as ruC from "@/content";
import * as ruS from "@/sections";
import * as enC from "@/content-en";
import * as enS from "@/sections-en";
import { order } from "@/lib/style";

// Словари контента: ru - канон, en - та же форма (см. content-en.ts).
const DICTS = {
  ru: { c: ruC, s: ruS },
  en: { c: enC, s: enS },
} as const;

function HomeInner() {
  const { lang, ui } = useLang();
  const { c, s } = DICTS[lang];
  const tg = `https://t.me/${c.person.telegram}`;

  // Schema.org для Яндекса и Google: кто это, чем занимается и как с ним связаться.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${c.person.site}#person`,
        name: c.person.name,
        jobTitle: c.person.role,
        url: c.person.site,
        email: `mailto:${c.person.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Ессентуки", addressCountry: "RU" },
        sameAs: [`https://github.com/${c.person.github}`, tg],
        knowsAbout: ["RAG", "ИИ-агенты", "MCP", "n8n", "LangGraph", "C#", "ASP.NET Core", "Next.js", "PostgreSQL", "YandexGPT", "GigaChat"],
      },
      {
        "@type": "ProfessionalService",
        name: `${c.person.name} - внедрение ИИ в бизнес`,
        url: c.person.site,
        description: c.hero.lead,
        provider: { "@id": `${c.person.site}#person` },
        areaServed: "RU",
        availableLanguage: ["ru", "en"],
        knowsAbout: c.directions.map((d) => d.title),
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  // Одна колонка на всю страницу: шапка, секции и подвал на одних вертикалях.
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Motion />
      <ScrollFX />
      <SiteFX />

      <header className="bar">
        <div className="bar__inner container">
          <a className="bar__block bar__brand" href="#top" aria-label={ui.navTopAria}>
            <Logo />
            <span className="bar__brand-text">
              <strong>DotNotFact</strong>
              <span>{c.person.role}</span>
            </span>
          </a>
          <nav className="bar__block bar__nav" aria-label={ui.navAria}>
            {c.nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <HeaderControls />
          <a className="btn bar__cta" href={tg}>
            {ui.write}
          </a>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero__grid">
            <div className="hero__about">
              <p className="status hero__in" style={order(0)}>
                <span className="pulse" aria-hidden="true" />
                {c.person.status}
              </p>
              <h1 className="hero__title">
                {c.hero.title.map((line, i) => (
                  <span key={line} className="hero__line hero__in" style={order(i + 1)}>
                    {line}
                  </span>
                ))}
              </h1>
              <p className="hero__lead hero__in" style={order(2)}>
                {c.hero.lead}
              </p>
              <p className="hero__note hero__in" style={order(3)}>
                {c.hero.note}
              </p>
              {/* Одна кнопка вместо двух (владелец п.11): навигация уже в шапке. */}
              <div className="actions hero__in" style={order(4)}>
                <a className="btn" href={tg}>
                  {ui.heroDiscuss}
                </a>
              </div>
            </div>
            <div className="hero__pic hero__in" style={order(2)} data-parallax="0.06">
              <Cat />
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="manifesto-h" data-reveal>
          <div className="manifesto glass">
            <svg className="manifesto__icon" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="24" cy="24" r="2.5" fill="currentColor" />
              <path d="M24 2v8M24 38v8M2 24h8M38 24h8" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div>
              <h2 id="manifesto-h" className="h2">
                {c.manifesto.title}
              </h2>
              <p className="lead">{c.manifesto.body}</p>
              <p className="manifesto__note">{ui.manifestoNote}</p>
            </div>
          </div>
        </section>

        <section id="directions" className="section" aria-labelledby="directions-h">
          <h2 id="directions-h" className="h2" data-reveal>
            {ui.directionsH}
          </h2>
          <ul className="cards">
            {c.directions.map((d, i) => (
              <FlipCard key={d.title} d={d} i={i} tg={tg} />
            ))}
          </ul>
        </section>

        <section id="stack" className="section" aria-labelledby="stack-h">
          <div className="section__head" data-reveal>
            <h2 id="stack-h" className="h2">
              {ui.stackH}
            </h2>
            <p className="section__lead">{ui.stackLead}</p>
          </div>
          <ul className="cards">
            {c.layers.map((l, i) => (
              <LayerCard key={l.title} l={l} i={i} />
            ))}
          </ul>
        </section>

        <section id="pipeline" className="section" aria-labelledby="pipeline-h">
          <div className="section__head" data-reveal>
            <h2 id="pipeline-h" className="h2">
              {ui.pipelineH}
            </h2>
            <p className="section__lead">{ui.pipelineLead}</p>
          </div>
          <PipelineConveyor stages={s.pipelineStages} aria={ui.conveyorAria} />
        </section>

        <section id="tech" className="section" aria-labelledby="tech-h">
          <div className="section__head" data-reveal>
            <h2 id="tech-h" className="h2">
              {ui.techH}
            </h2>
            <p className="section__lead">{ui.techLead}</p>
          </div>
          <TechSlider techStack={s.techStack} />
        </section>

        <section id="principles" className="section" aria-labelledby="principles-h">
          <div className="section__head" data-reveal>
            <h2 id="principles-h" className="h2">
              {ui.principlesH}
            </h2>
            <p className="section__lead">{ui.principlesLead}</p>
          </div>
          <div className="facts glass" data-reveal>
            {s.principles.map((p) => (
              <details key={p.title} className="facts__item">
                <summary>{p.title}</summary>
                <p>{p.body}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="practice" className="section" aria-labelledby="practice-h">
          <div className="section__head" data-reveal>
            <h2 id="practice-h" className="h2">
              {ui.practiceH}
            </h2>
            <p className="section__lead">{ui.practiceLead}</p>
          </div>
          <div className="cards">
            {c.stories.map((st, i) => (
              <article key={st.lead} className="card" data-reveal style={order(i % 2)}>
                <h3>{st.lead}</h3>
                <p>{st.body}</p>
                <p>
                  <mark className="price">{st.price}</mark>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-h">
          <div className="section__head" data-reveal>
            <h2 id="projects-h" className="h2">
              {ui.projectsH}
            </h2>
            <p className="section__lead">{ui.projectsLead}</p>
          </div>
          <div className="cards">
            {c.projects.map((p, i) => (
              <ProjectCard key={p.name} p={p} i={i} />
            ))}
          </div>
        </section>

        <section id="evals" className="section" aria-labelledby="evals-h">
          <div className="section__head" data-reveal>
            <h2 id="evals-h" className="h2">
              {c.evals.title}
            </h2>
            <p className="section__lead">{c.evals.lead}</p>
          </div>
          <div className="evals glass" data-reveal>
            <ul className="evals__nums">
              {c.evals.numbers.map((x) => (
                <li key={x.label}>
                  <strong>{x.n}</strong>
                  <span>{x.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="cards">
            {c.evals.rules.map((r, i) => (
              <article key={r.title} className="card" data-reveal style={order(i % 2)}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="models" className="section" aria-labelledby="models-h">
          <div className="section__head" data-reveal>
            <h2 id="models-h" className="h2">
              {c.localModels.title}
            </h2>
            <p className="section__lead">{c.localModels.lead}</p>
          </div>
          <div className="cards">
            {c.localModels.facts.map((f, i) => (
              <article key={f.title} className="card" data-reveal style={order(i % 2)}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="harness" className="section" aria-labelledby="harness-h">
          <div className="section__head" data-reveal>
            <h2 id="harness-h" className="h2">
              {c.harness.title}
            </h2>
            <p className="section__lead">{c.harness.lead}</p>
          </div>
          <div className="harness-panel" data-reveal>
            <ul className="harness-grid">
              {c.harness.blocks.map((b) => (
                <li key={b.name} className="harness-cell">
                  <h3>{b.name}</h3>
                  <p>{b.body}</p>
                </li>
              ))}
            </ul>
            <p className="harness-agent">{ui.harnessAgent}</p>
            <PipelineLoader steps={ui.loaderSteps} aria={ui.loaderAria} />
          </div>
        </section>

        <section id="packages" className="section" aria-labelledby="packages-h">
          <div className="section__head" data-reveal>
            <h2 id="packages-h" className="h2">
              {ui.packagesH}
            </h2>
            <p className="section__lead">{ui.packagesLead}</p>
          </div>
          <ol className="cards cards--4 steps">
            {c.packages.map((pk, i) => (
              <li key={pk.title} className="step step--package" data-reveal style={order(i % 2)}>
                <span className="step__n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{pk.title}</h3>
                <p className="step__time">{pk.time}</p>
                <p>{pk.body}</p>
                <p className="step__get">{pk.get}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="section" aria-labelledby="faq-h">
          <h2 id="faq-h" className="h2" data-reveal>
            {ui.faqH}
          </h2>
          <div className="faq" data-reveal>
            {c.faq.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section cta" aria-labelledby="cta-h" data-reveal>
          <h2 id="cta-h" className="cta__title">
            {c.cta.title}
          </h2>
          <p className="lead">{c.cta.body}</p>
          <div className="actions">
            <a className="btn" href={tg}>
              {ui.ctaWrite}
            </a>
            {/* Почта - текстовая ссылка, не кнопка (владелец п.11: меньше кнопок). */}
            <a className="link-quiet" href={`mailto:${c.person.email}`}>
              {ui.ctaMail}
            </a>
          </div>
        </section>

        <footer className="foot">
          <span>
            © 2026 {c.person.name} · {ui.footMade}
          </span>
          <a href={`https://github.com/${c.person.github}`} rel="me">
            GitHub
          </a>
        </footer>
      </main>
    </>
  );
}

export default function Home() {
  return (
    <LangProvider>
      <HomeInner />
    </LangProvider>
  );
}