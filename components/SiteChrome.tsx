"use client";
import { useEffect, useState } from "react";
import { content, type Lang } from "./content";

export default function SiteChrome({
  lang = "en",
  page = "home",
  toggleHref,
}: {
  lang?: Lang;
  page?: "home" | "blog";
  toggleHref?: string;
}) {
  const nav = content[lang].nav;
  const homeBase = lang === "pt" ? "/pt" : "/";
  const blogHref = lang === "pt" ? "/pt/blog" : "/blog";
  const links = [
    ["about", nav.about],
    ["stack", nav.stack],
    ["experience", nav.experience],
    ["project", nav.project],
    ["contact", nav.contact],
  ] as const;
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = links
      .map(([id]) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("in");
            reveal.unobserve(e.target);
          }
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      reveal.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <header className={`site-nav${scrolled ? " scrolled" : ""}`}>
      <a className="brand" href={page === "blog" ? homeBase : "#top"} aria-label={nav.home}>
        <span className="brand-mark" aria-hidden="true">TM</span>
        <span className="brand-name">Thiago Muniz</span>
      </a>
      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="primary-nav"
        aria-label={open ? nav.closeMenu : nav.openMenu}
        onClick={() => setOpen(!open)}
      >
        <span /><span />
      </button>
      <nav id="primary-nav" className={open ? "open" : ""} aria-label={nav.primary}>
        {links.map(([id, label]) => (
          <a
            key={id}
            href={page === "blog" ? `${homeBase === "/" ? "" : homeBase}#${id}` : `#${id}`}
            className={page === "home" && active === id ? "active" : ""}
            aria-current={page === "home" && active === id ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a
          href={blogHref}
          className={page === "blog" ? "active" : ""}
          aria-current={page === "blog" ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {nav.blog}
        </a>
        <a className="lang-toggle" href={toggleHref ?? nav.toggleHref} hrefLang={lang === "en" ? "pt-BR" : "en"} aria-label={nav.toggleAria} onClick={() => setOpen(false)}>
          {nav.toggleLabel}
        </a>
        <a className="nav-cta" href="/resume.pdf" onClick={() => setOpen(false)}>
          {nav.resume}
          <span aria-hidden="true"> ↓</span>
        </a>
      </nav>
    </header>
  );
}
