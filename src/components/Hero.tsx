export default function Hero() {
  return (
    <section className="hero-clean" id="home">
      <div className="hero-clean-inner">
        <h1 className="hero-role-headline">
          WEB &amp; MOBILE DEVELOPER <span className="role-separator">•</span>{" "}
          <span className="hero-gradient-text">QUALITY ASSURANCE</span>
        </h1>

        <p className="hero-tagline">
          Building reliable software that solves real-world problems.
        </p>

        <p className="hero-description">
          I focus on understanding the{" "}
          <span className="highlight">actual problem first</span> and finding
          the simplest, most reliable way to solve it—whether that means
          building <span className="highlight">web or mobile apps</span> with{" "}
          <span className="highlight">Flutter, React, Next.js</span>, and{" "}
          <span className="highlight">Django</span>, or choosing{" "}
          <span className="highlight">whatever tool fits the job best</span>. I
          also enjoy <span className="highlight">Quality Assurance</span>,
          testing APIs and edge cases to make sure the final solution actually
          holds up in real use.
        </p>

        <div className="hero-clean-actions">
          <a
            href="/resume.pdf"
            download="Abishek-Mandal-CV.pdf"
            className="hero-cv-button"
          >
            Download CV ↓
          </a>

          <a
            href="https://github.com/abishekkrmandal7749-hash"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/abishek-mandal-817240374/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

        <div className="hero-location">
          <span>📍 Lalitpur, Nepal</span>
          <span className="location-divider">•</span>
          <strong>Open to Work (Nepal, UAE &amp; Remote)</strong>
        </div>
      </div>
    </section>
  );
}
