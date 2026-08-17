const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="logo">
          <span className="logo-icon">❄</span>

          <span>
            <strong>KRİSTAL</strong>
            <small>FROST</small>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#home">Ana səhifə</a>
          <a href="#services">Xidmətlər</a>
          <a href="#contact">Əlaqə</a>
        </nav>

        <a href="#contact" className="nav-button">
          Əlaqə saxla
        </a>

        <button className="menu-button">☰</button>
      </div>
    </header>
  );
};

export default Navbar;