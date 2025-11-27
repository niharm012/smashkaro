import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import "./MarqueeBanner.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          {/* ✅ Clickable Logo */}
          <Link
            to="/"
            className="navbar-logo"
            onClick={() => setMenuOpen(false)}
          >
            <img src={logo} alt="SmashKaro Logo" />
            <span>SMASHKARO</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <div
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Navigation Links */}
          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link to="/coaching" onClick={() => setMenuOpen(false)}>
              Coaching
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Scrolling banner below navbar */}
      <Link to="/coaching/summercamp" className="marquee-banner-link">
      <div className="marquee-banner">
        <div className="marquee-content">
          ☀️ SUMMER CAMP 2026 ☀️ SMASH HARDER 💪 SUMMER CAMP 2026 ☀️ SMASH HARDER 💪
          SUMMER CAMP 2026 ☀️ SMASH HARDER 💪 SUMMER CAMP 2026 ☀️ SMASH HARDER 💪
        </div>
      </div>
    </Link>
    </>
  );
}
