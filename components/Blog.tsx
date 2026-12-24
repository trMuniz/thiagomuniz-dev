import SiteChrome from "./SiteChrome";
import { content, type Lang } from "./content";
import { blogUi, formatDate, posts, readingMinutes, type Post } from "./posts";

function blogBase(lang: Lang) {
  return lang === "pt" ? "/pt/blog" : "/blog";
}

export function BlogShell({
  lang,
  toggleHref,
  children,
}: {
  lang: Lang;
  toggleHref: string;
  children: React.ReactNode;
}) {
  const c = content[lang];
  return (
    <>
      <a className="skip" href="#main">{c.skip}</a>
      <SiteChrome lang={lang} page="blog" toggleHref={toggleHref} />
      <main id="main">{children}</main>
      <footer>
        <p className="footer-brand">Thiago Muniz</p>
        <p>{c.footer.role}</p>
        <p className="footer-note">{c.footer.note}</p>
      </footer>
    </>
  );
}

export function BlogList({ lang }: { lang: Lang }) {
  const ui = blogUi[lang];
  return (
    <BlogShell lang={lang} toggleHref={lang === "pt" ? "/blog" : "/pt/blog"}>
      <section className="blog-hero" aria-labelledby="blog-title">
        <p className="kicker">{ui.kicker}</p>
        <h1 id="blog-title" className="blog-h1">{ui.title}</h1>
        <p className="lede">{ui.lede}</p>
      </section>
      <section className="blog-list" aria-label={ui.kicker}>
        {posts.map((post) => (
          <article key={post.slug} className="card blog-card">
            <p className="blog-meta">
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              <span aria-hidden="true"> · </span>
              {readingMinutes(post, lang)} {ui.minutes}
            </p>
            <h2 className="blog-card-title">
              <a href={`${blogBase(lang)}/${post.slug}`}>{post[lang].title}</a>
            </h2>
            <p>{post[lang].description}</p>
            <ul className="tags small">
              {post.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="blog-read">
              <a href={`${blogBase(lang)}/${post.slug}`}>{ui.readPost} →</a>
            </p>
          </article>
        ))}
      </section>
    </BlogShell>
  );
}

export function BlogPost({ lang, post }: { lang: Lang; post: Post }) {
  const ui = blogUi[lang];
  const text = post[lang];
  const other = lang === "pt" ? "en" : "pt";
  return (
    <BlogShell lang={lang} toggleHref={`${blogBase(other)}/${post.slug}`}>
      <article className="post">
        <p className="blog-back">
          <a href={blogBase(lang)}>{ui.backToBlog}</a>
        </p>
        <p className="kicker">{ui.kicker}</p>
        <h1 className="blog-h1">{text.title}</h1>
        <p className="blog-meta">
          {ui.publishedOn}{" "}
          <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
          <span aria-hidden="true"> · </span>
          {readingMinutes(post, lang)} {ui.minutes}
          <span aria-hidden="true"> · </span>
          {ui.byline}
        </p>
        <div className="post-body">
          {text.body.map((block, i) => {
            if ("h" in block) return <h2 key={i} className="post-h2">{block.h}</h2>;
            if ("code" in block)
              return (
                <pre key={i} className="post-code">
                  <code>{block.code}</code>
                </pre>
              );
            if ("ul" in block)
              return (
                <ul key={i} className="post-ul">
                  {block.ul.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            return <p key={i}>{block.p}</p>;
          })}
        </div>
        <ul className="tags small">
          {post.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="actions">
          <a className="btn" href={post.repo} target="_blank" rel="noreferrer">
            {ui.codeOnGithub} ↗
          </a>
          <a className="btn ghost" href={blogBase(lang)}>
            {ui.backToBlog}
          </a>
        </div>
      </article>
    </BlogShell>
  );
}
