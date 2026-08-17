import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">

        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-icon">❄</span>

          <span>
            <strong>KRİSTAL</strong>
            <small>FROST</small>
          </span>
        </a>

        {/* Desktop menu */}
        <nav className="nav-links">
          <a href="#home">Ana səhifə</a>
          <a href="#services">Xidmətlər</a>
          <a href="#contact">Əlaqə</a>
        </nav>

        <a href="#contact" className="nav-button">
          Əlaqə saxla
        </a>

        {/* Mobile button */}
        <button
  type="button"
  className={`menu-button ${menuOpen ? "active" : ""}`}
  onClick={() => {
    console.log("MENU CLICK");
    setMenuOpen((prev) => !prev);
  }}
  aria-label="Menyu"
>
  <span></span>
  <span></span>
  <span></span>
</button>

      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

        <a href="#home" onClick={closeMenu}>
          Ana səhifə
        </a>

        <a href="#services" onClick={closeMenu}>
          Xidmətlər
        </a>

        <a href="#contact" onClick={closeMenu}>
          Əlaqə
        </a>

        <a
          href="https://wa.me/994703170608"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-whatsapp"
          onClick={closeMenu}
        >
          WhatsApp ilə yaz
          <span>↗</span>
        </a>

      </div>
    </header>
  );
};

export default Navbar;