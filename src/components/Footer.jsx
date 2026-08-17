const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-icon">❄</span>

              <span>
                <strong>KRİSTAL</strong>
                <small>FROST</small>
              </span>
            </a>

            <p>
              Kondisioner, VRF , Çiller və Multi sistemləri üzrə
              peşəkar təmir və texniki xidmət.
            </p>

            <a
              href="https://wa.me/994703170608"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-whatsapp"
            >
              WhatsApp ilə əlaqə →
            </a>
          </div>

          <div className="footer-column">
            <h4>Səhifələr</h4>

            <a href="#home">Ana səhifə</a>
            <a href="#services">Xidmətlər</a>
            <a href="#contact">Əlaqə</a>
          </div>

          <div className="footer-column">
            <h4>Xidmətlər</h4>

            <a href="#services">Kondisioner</a>
            <a href="#services">VRF sistemləri</a>
            <a href="#services">Chiller sistemləri</a>
            <a href="#services">Texniki servis</a>
          </div>

          <div className="footer-column">
            <h4>Əlaqə</h4>

            <a href="tel:+994703170608">
              070 317 06 08
            </a>

            <a
              href="https://wa.me/994703170608"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>

            <span>Bakı, Azərbaycan</span>
          </div>

        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Kristal Frost. Bütün hüquqlar qorunur.
          </span>

          <span>
            Professional HVAC Solutions
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;