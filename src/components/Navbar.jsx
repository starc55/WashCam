import React, { useState, useEffect } from "react";
import logo from "../assets/logo.svg";
import "./component.css";

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const controlNavbar = () => {
      if (window.scrollY > lastScrollY) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  const scrollToMain = () => {
    const mainSection = document.querySelector("#main");
    if (mainSection) {
      mainSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`navbar ${showNavbar ? "navbar--visible" : "navbar--hidden"}`}
    >
      <div className="navbar__logo" onClick={scrollToMain}>
        <img src={logo} alt="WashCam logo" className="navbar__logo-img" />
        <span className="navbar__title">WASHCAM</span>
      </div>

      <div
        className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav className={`navbar__links ${menuOpen ? "active" : ""}`}>
        {["Asosiy", "Xizmatlar", "Biz haqimizda", "Aloqa"].map((item, idx) => (
          <a
            key={idx}
            href={`#${item.toLowerCase().replace(/\s/g, "")}`}
            className="navbar__link"
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </a>
        ))}

        <div className="navbar__language-wrapper">
          <select name="language" className="navbar__language">
            <option value="uz">UZ</option>
            <option value="ru">RU</option>
          </select>
        </div>

        <button className="navbar__download">Yuklab olish</button>
      </nav>
    </header>
  );
};

export default Navbar;
