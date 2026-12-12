
export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="logo">
        Developer<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="mailto:your-email@example.com" className="nav-button">
        Let's Talk ↗
      </a>
    </nav>
  );
}
