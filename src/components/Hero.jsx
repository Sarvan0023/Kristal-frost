import chillerImage from "../assets/kristal-frost-chiller-hero.png";
const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-glow"></div>

      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <span></span>
            HVAC • VRF • CHILLER • MULTI SISTEM
          </div>

          <h1>
            Komfortun
            <br />
            <span>soyuq tərəfi.</span>
          </h1>

          <p>
            Kondisioner, VRF , Çiller və Multi sistemlərinin
            texniki xidməti və peşəkar təmiri.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="primary-button">
              Xidmət sifariş et
              <span>→</span>
            </a>

            <a href="#services" className="secondary-button">
              Xidmətlərimiz
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>10+</strong>
              <span>İl təcrübə</span>
            </div>

            <div>
              <strong>500+</strong>
              <span>Tamamlanan iş</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Texniki dəstək</span>
            </div>
          </div>
        </div>

    <div className="hero-visual">
  <img
    src={chillerImage}
    alt="Kristal Frost Chiller sistemi"
    className="chiller-image"
  />
</div>
        
      </div>

      <div className="hero-bottom">
        <div className="container">
          <span>Scroll aşağı</span>
          <span className="scroll-line"></span>
        </div>
      </div>
    </section>
  );
};

export default Hero;