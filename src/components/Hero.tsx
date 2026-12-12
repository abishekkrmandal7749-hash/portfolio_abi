export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          Available for opportunities
        </div>

        <p className="eyebrow">HELLO, I'M A SOFTWARE DEVELOPER</p>

        <h1>
          Building digital
          <br />
          products that
          <br />
          <span>solve real problems.</span>
        </h1>

        <p className="hero-description">
          I develop web and mobile applications using Flutter, Python and modern
          backend technologies. I enjoy turning practical ideas into useful
          digital solutions.
        </p>
      </div>

      <div className="hero-actions">
        <a href="#projects" className="primary-button">
          Explore My Work ↗
        </a>

        <a href="#contact" className="secondary-button">
          Get In Touch
        </a>

        <div className="hero-location">
          Based in Nepal · Open to international opportunities
        </div>
      </div>

      <div className="hero-card">
        <div className="card-top">
          <span>DEVELOPER PROFILE</span>
          <span className="card-indicator">●</span>
        </div>

        <div className="code-window">
          <p>
            <span className="code-purple">const</span> developer = {"{"}
          </p>
          <p className="indent">
            name: <span className="code-green">"Your Name"</span>,
          </p>
          <p className="indent">
            role: <span className="code-green">"Full-Stack Developer"</span>,
          </p>
          <p className="indent">
            frontend: <span className="code-green">"Flutter"</span>,
          </p>
          <p className="indent">
            backend: <span className="code-green">"Django"</span>,
          </p>
          <p className="indent">
            language: <span className="code-green">"Python"</span>,
          </p>
          <p className="indent">
            passion: <span className="code-green">"Problem Solving"</span>
          </p>
          <p>{"};"}</p>
        </div>

        <div className="card-footer">
          <span>BUILDING WITH PURPOSE</span>
          <span>01 / 04</span>
        </div>
      </div>
      <div className="social-links">
        <a
          href="https://github.com/YOUR_USERNAME"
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
    </section>
  );
}
