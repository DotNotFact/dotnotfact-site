import { Cat } from "@/components/Cat";
import { FlipCard } from "@/components/FlipCard";
import { LayerCard } from "@/components/LayerCard";
import { Logo } from "@/components/Logo";
import { Motion } from "@/components/Motion";
import { PipelineConveyor } from "@/components/PipelineConveyor";
import { PipelineLoader } from "@/components/PipelineLoader";
import { ScrollFX } from "@/components/ScrollFX";
import { TechSlider } from "@/components/TechSlider";
import { order } from "@/lib/style";
import { principles } from "@/sections";
import {
  cta,
  directions,
  evals,
  faq,
  harness,
  hero,
  layers,
  localModels,
  manifesto,
  nav,
  packages,
  person,
  projects,
  stories,
} from "@/content";

const tg = `https://t.me/${person.telegram}`;

// Schema.org для Яндекса и Google: кто это, чем занимается и как с ним связаться.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${person.site}#person`,
      name: person.name,
      jobTitle: person.role,
      url: person.site,
      email: `mailto:${person.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Ессентуки", addressCountry: "RU" },
      sameAs: [`https://github.com/${person.github}`, tg],
      knowsAbout: ["RAG", "ИИ-агенты", "MCP", "n8n", "LangGraph", "C#", "ASP.NET Core", "Next.js", "PostgreSQL", "YandexGPT", "GigaChat"],
    },
    {
      "@type": "ProfessionalService",
      name: `${person.name} - внедрение ИИ в бизнес`,
      url: person.site,
      description: hero.lead,
      provider: { "@id": `${person.site}#person` },
      areaServed: "RU",
      availableLanguage: "ru",
      knowsAbout: directions.map((d) => d.title),
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};
// Одна колонка на всю страницу: шапка, секции и подвал на одних вертикалях.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Motion />
      <ScrollFX />

      <header className="bar">
        <div className="bar__inner container">
          <a className="bar__block bar__brand" href="#top" aria-label="Наверх">
            <Logo />
            <span className="bar__brand-text">
              <strong>DotNotFact</strong>
              <span>{person.role}</span>
            </span>
          </a>
          <nav className="bar__block bar__nav" aria-label="Разделы">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="btn bar__cta" href={tg}>
            Написать
          </a>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero__grid">
            <div className="hero__about">
              <p className="status hero__in" style={order(0)}>
                <span className="pulse" aria-hidden="true" />
                {person.status}
              </p>
              <h1 className="hero__title">
                {hero.title.map((line, i) => (
                  <span key={line} className="hero__line hero__in" style={order(i + 1)}>
                    {line}
                  </span>
                ))}
              </h1>
              <p className="hero__lead hero__in" style={order(2)}>
                {hero.lead}
              </p>
              <p className="hero__note hero__in" style={order(3)}>
                {hero.note}
              </p>
              <div className="actions hero__in" style={order(4)}>
                <a className="btn" href={tg}>
                  Обсудить проект
                </a>
                <a className="btn btn--ghost" href="#directions">
                  Что я строю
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
                {manifesto.title}
              </h2>
              <p className="lead">{manifesto.body}</p>
              <p className="manifesto__note">
                процесс &gt; демо: критерии, гейты и логи вместо «поверьте мне»
              </p>
            </div>
          </div>
        </section>

        <section id="directions" className="section" aria-labelledby="directions-h">
          <h2 id="directions-h" className="h2" data-reveal>
            Что я строю
          </h2>
          <ul className="cards">
            {directions.map((d, i) => (
              <FlipCard key={d.title} d={d} i={i} tg={tg} />
            ))}
          </ul>
        </section>

        <section id="stack" className="section" aria-labelledby="stack-h">
          <div className="section__head" data-reveal>
            <h2 id="stack-h" className="h2">
              Как я строю ИИ-системы
            </h2>
            <p className="section__lead">Шесть слоёв. За каждый отвечает инженер, а не фреймворк.</p>
          </div>
          <ul className="cards">
            {layers.map((l, i) => (
              <LayerCard key={l.title} l={l} i={i} />
            ))}
          </ul>
        </section>

        <section id="pipeline" className="section" aria-labelledby="pipeline-h">
          <div className="section__head" data-reveal>
            <h2 id="pipeline-h" className="h2">
              Как проходит задача
            </h2>
            <p className="section__lead">Харнес, а не магия: у каждого этапа проверяемый результат.</p>
          </div>
          <PipelineConveyor />
        </section>

        <section id="tech" className="section" aria-labelledby="tech-h">
          <div className="section__head" data-reveal>
            <h2 id="tech-h" className="h2">
              Чем работаю
            </h2>
            <p className="section__lead">Инструменты под задачу; выбор - по замеру, а не по моде.</p>
          </div>
          <TechSlider />
        </section>

        <section id="principles" className="section" aria-labelledby="principles-h">
          <div className="section__head" data-reveal>
            <h2 id="principles-h" className="h2">
              Принципы
            </h2>
            <p className="section__lead">Шесть правил, по которым принимаются решения - открой любое.</p>
          </div>
          <div className="facts glass" data-reveal>
            {principles.map((p) => (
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
              Как я принимаю решения
            </h2>
            <p className="section__lead">У каждого решения есть цена. Я называю её заранее.</p>
          </div>
          <div className="cards">
            {stories.map((s, i) => (
              <article key={s.lead} className="card" data-reveal style={order(i % 2)}>
                <h3>{s.lead}</h3>
                <p>{s.body}</p>
                <p>
                  <mark className="price">{s.price}</mark>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-h">
          <div className="section__head" data-reveal>
            <h2 id="projects-h" className="h2">
              Проекты
            </h2>
            <p className="section__lead">Код в репозиториях, а не в скриншотах: три системы, которые я содержу.</p>
          </div>
          <div className="cards">
            {projects.map((p, i) => (
              <article key={p.name} className="card" data-reveal style={order(i % 2)}>
                <h3>{p.name}</h3>
                <p className="card__role">{p.role}</p>
                <p>{p.body}</p>
                <ul className="card__tags" aria-label="Технологии">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="evals" className="section" aria-labelledby="evals-h">
          <div className="section__head" data-reveal>
            <h2 id="evals-h" className="h2">
              {evals.title}
            </h2>
            <p className="section__lead">{evals.lead}</p>
          </div>
          <div className="evals glass" data-reveal>
            <ul className="evals__nums">
              {evals.numbers.map((x) => (
                <li key={x.label}>
                  <strong>{x.n}</strong>
                  <span>{x.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="cards">
            {evals.rules.map((r, i) => (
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
              {localModels.title}
            </h2>
            <p className="section__lead">{localModels.lead}</p>
          </div>
          <div className="cards">
            {localModels.facts.map((f, i) => (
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
              {harness.title}
            </h2>
            <p className="section__lead">{harness.lead}</p>
          </div>
          <div className="harness-panel" data-reveal>
            <ul className="harness-grid">
              {harness.blocks.map((b) => (
                <li key={b.name} className="harness-cell">
                  <h3>{b.name}</h3>
                  <p>{b.body}</p>
                </li>
              ))}
            </ul>
            <p className="harness-agent">
              Всё это вместе = агент, чьи шаги проверяемы: у каждого этапа есть критерий, лог и цена.
            </p>
            <PipelineLoader />
          </div>
        </section>

        <section id="packages" className="section" aria-labelledby="packages-h">
          <div className="section__head" data-reveal>
            <h2 id="packages-h" className="h2">
              Как работаем
            </h2>
            <p className="section__lead">Пакетами, а не почасово: вы платите за результат, а не за мои часы.</p>
          </div>
          <ol className="cards cards--4 steps">
            {packages.map((s, i) => (
              <li key={s.title} className="step step--package" data-reveal style={order(i % 2)}>
                <span className="step__n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p className="step__time">{s.time}</p>
                <p>{s.body}</p>
                <p className="step__get">{s.get}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="section" aria-labelledby="faq-h">
          <h2 id="faq-h" className="h2" data-reveal>
            Частые вопросы
          </h2>
          <div className="faq" data-reveal>
            {faq.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section cta" aria-labelledby="cta-h" data-reveal>
          <h2 id="cta-h" className="cta__title">
            {cta.title}
          </h2>
          <p className="lead">{cta.body}</p>
          <div className="actions">
            <a className="btn" href={tg}>
              Написать в Telegram
            </a>
            <a className="btn btn--ghost" href={`mailto:${person.email}`}>
              Написать на почту
            </a>
          </div>
        </section>

        <footer className="foot">
          <span>
            © 2026 {person.name} · сделано на своём харнесе
          </span>
          <a href={`https://github.com/${person.github}`} rel="me">
            GitHub
          </a>
        </footer>
      </main>
    </>
  );
}
