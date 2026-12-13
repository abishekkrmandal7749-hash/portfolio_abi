"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <a href="#" className="logo" onClick={closeMenu}>
          Abishek<span>.</span>
        </a>

        <div className="nav-right">
          <div className="nav-links">
            <a href="#services">What I Do</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <a
            href="/resume.pdf"
            download="Abishek_Kumar_Mandal_CV.pdf"
            className="nav-button"
          >
            Download CV
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-nav-drawer">
          <a href="#services" onClick={closeMenu}>
            What I Do
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
