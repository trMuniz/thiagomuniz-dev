export default function NotFound() {
  return (
    <main>
      <section className="hero" aria-labelledby="nf-title">
        <p className="eyebrow">404 — test failed, gracefully</p>
        <h1 id="nf-title">This page didn&rsquo;t pass.</h1>
        <p className="lede">
          The route you asked for doesn&rsquo;t exist. Everything that does is one click away.
        </p>
        <div className="actions">
          <a className="btn primary" href="/">Back home</a>
          <a className="btn" href="/resume.pdf">Download resume</a>
        </div>
      </section>
    </main>
  );
}
