import SiteChrome from "./SiteChrome";
import ContactForm from "./ContactForm";
import { buildStack, qualityStack, content, type Lang } from "./content";

export default function HomePage({ lang }: { lang: Lang }) {
  const c = content[lang];
  return (
    <>
      <a className="skip" href="#main">{c.skip}</a>
      <SiteChrome lang={lang} />
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />
          <p className="eyebrow reveal">
            <span className="pulse" aria-hidden="true" />
            {c.hero.eyebrow}
          </p>
          <h1 id="hero-title" className="reveal">
            {c.hero.titleA}
            <span className="hero-accent">{c.hero.titleB}</span>
          </h1>
          <p className="lede reveal">
            {c.hero.ledePre}<strong>{c.hero.ledeStrong}</strong>{c.hero.ledePost}
          </p>
          <div className="actions reveal">
            <a className="btn primary" href="/resume.pdf">
              {c.hero.resume} <span aria-hidden="true">↓</span>
            </a>
            <a className="btn" href="#project">{c.hero.framework}</a>
            <a className="btn ghost" href="#contact">{c.hero.contact}</a>
          </div>
          <dl className="hero-stats reveal" aria-label={c.hero.statsLabel}>
            {c.hero.stats.map(([dt, dd]) => (
              <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>
            ))}
          </dl>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <p className="kicker reveal">{c.about.kicker}</p>
          <h2 id="about-title" className="reveal">{c.about.title[0]}<br />{c.about.title[1]}</h2>
          <div className="about-grid">
            <div className="reveal">
              <p className="lead">{c.about.lead}</p>
              <p>{c.about.p2}</p>
              <p>{c.about.p3}</p>
            </div>
            <aside className="about-card reveal" aria-label={c.about.glanceTitle}>
              <h3>{c.about.glanceTitle}</h3>
              <ul>
                {c.about.glance.map(([k, v]) => (
                  <li key={k}><span>{k}</span>{v}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section id="stack" className="section" aria-labelledby="stack-title">
          <p className="kicker reveal">{c.stack.kicker}</p>
          <h2 id="stack-title" className="reveal">{c.stack.title}</h2>
          <div className="grid two">
            <article className="card stack-card reveal">
              <p className="card-eyebrow">{c.stack.buildEyebrow}</p>
              <h3>{c.stack.buildTitle}</h3>
              <p>{c.stack.buildBody}</p>
              <ul className="tags">{buildStack.map((s) => <li key={s}>{s}</li>)}</ul>
            </article>
            <article className="card stack-card reveal">
              <p className="card-eyebrow">{c.stack.qualityEyebrow}</p>
              <h3>{c.stack.qualityTitle}</h3>
              <p>{c.stack.qualityBody}</p>
              <ul className="tags">{qualityStack.map((s) => <li key={s}>{s}</li>)}</ul>
            </article>
          </div>
        </section>

        <section id="experience" className="section" aria-labelledby="exp-title">
          <p className="kicker reveal">{c.experience.kicker}</p>
          <h2 id="exp-title" className="reveal">{c.experience.title}</h2>
          <p className="section-lede reveal">{c.experience.lede}</p>
          <div className="grid clients">
            {c.experience.clients.map((cl) => (
              <article className="card client reveal" key={cl.name}>
                <p className="sector">{cl.sector} · {cl.place}</p>
                <h3>{cl.name}</h3>
                <p className="role">{cl.role}</p>
                <p>{cl.work}</p>
                <ul className="tags small">{cl.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="earlier reveal">{c.experience.earlier}</p>
        </section>

        <section id="project" className="section" aria-labelledby="project-title">
          <p className="kicker reveal">{c.project.kicker}</p>
          <h2 id="project-title" className="reveal">{c.project.title}</h2>
          <article className="card featured reveal">
            <div className="featured-main">
              <h3>{c.project.name}</h3>
              <p>{c.project.p1}</p>
              <p>{c.project.p2}</p>
              <div className="actions">
                <a className="btn primary" href="https://github.com/trMuniz/selenium-java-automation-framework">
                  {c.project.code} <span aria-hidden="true">↗</span>
                </a>
                <a className="btn" href="https://github.com/trMuniz/selenium-java-automation-framework/actions">
                  {c.project.ci} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="featured-side">
              <a href="https://github.com/trMuniz/selenium-java-automation-framework/actions" aria-label={c.project.ciAria}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={c.project.ciAlt} src="https://github.com/trMuniz/selenium-java-automation-framework/actions/workflows/ci.yml/badge.svg" width="120" height="20" loading="lazy" />
              </a>
              <ul className="spec">
                {c.project.spec.map(([k, v]) => (
                  <li key={k}><span>{k}</span>{v}</li>
                ))}
              </ul>
            </div>
          </article>
          <article className="card featured reveal" style={{ marginTop: 18 }}>
            <div className="featured-main">
              <h3>{c.project.second.name}</h3>
              <p>{c.project.second.p1}</p>
              <p>{c.project.second.p2}</p>
              <div className="actions">
                <a className="btn primary" href="https://github.com/trMuniz/spring-boot-task-api">
                  {c.project.code} <span aria-hidden="true">↗</span>
                </a>
                <a className="btn" href="https://github.com/trMuniz/spring-boot-task-api/actions">
                  {c.project.ci} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="featured-side">
              <a href="https://github.com/trMuniz/spring-boot-task-api/actions" aria-label={c.project.ciAria}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={c.project.ciAlt} src="https://github.com/trMuniz/spring-boot-task-api/actions/workflows/ci.yml/badge.svg" width="90" height="20" loading="lazy" />
              </a>
              <ul className="spec">
                {c.project.second.spec.map(([k, v]) => (
                  <li key={k}><span>{k}</span>{v}</li>
                ))}
              </ul>
            </div>
          </article>
          <div className="grid principles">
            {c.project.principles.map((p) => (
              <article className="card principle reveal" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section service" aria-labelledby="service-title">
          <p className="kicker reveal">{c.service.kicker}</p>
          <h2 id="service-title" className="reveal">{c.service.title}</h2>
          <p className="lead reveal">{c.service.lead}</p>
          <p className="reveal">{c.service.p2}</p>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <p className="kicker reveal">{c.contact.kicker}</p>
          <h2 id="contact-title" className="reveal">{c.contact.title[0]}<br />{c.contact.title[1]}</h2>
          <p className="section-lede reveal">{c.contact.lede}</p>
          <ContactForm lang={lang} />
          <div className="contact-grid reveal">
            <a className="contact-card" href="https://www.linkedin.com/in/trmuniz">
              <span>{c.contact.linkedin}</span><strong>linkedin.com/in/trmuniz</strong>
            </a>
            <a className="contact-card" href="https://github.com/trMuniz">
              <span>{c.contact.github}</span><strong>github.com/trMuniz</strong>
            </a>
          </div>
          <div className="actions reveal">
            <a className="btn primary big" href="/resume.pdf">{c.contact.resume} <span aria-hidden="true">↓</span></a>
          </div>
        </section>
      </main>
      <footer>
        <p className="footer-brand">Thiago Muniz</p>
        <p>{c.footer.role}</p>
        <p className="footer-note">{c.footer.note}</p>
      </footer>
    </>
  );
}
