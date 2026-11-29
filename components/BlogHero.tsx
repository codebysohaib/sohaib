export default function BlogHero() {
  return (
    <section className="blog-hero-v2">
      <div className="hero-orb hero-orb--violet" aria-hidden="true" />
      <div className="hero-orb hero-orb--peach" aria-hidden="true" />
      <div className="container blog-hero-inner-v2">
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>Blog</span>
        </div>
        <h1 className="blog-hero-title">
          Thoughts, projects, tutorials, and things I’m building.
        </h1>
        <p className="blog-hero-sub">
          Writing about software development, CLI engineering, mobile apps, design systems, and lessons learned along the way.
        </p>
      </div>
    </section>
  );
}
