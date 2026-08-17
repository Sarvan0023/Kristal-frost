const Services = () => {
  const services = [
    {
      number: "01",
      icon: "❄",
      title: "Kondisioner",
      text: "Split, inverter və digər kondisioner sistemlərinin diaqnostikası və təmiri.",
      tags: ["Quraşdırma", "Təmir", "Servis"],
    },
    {
      number: "02",
      icon: "◈",
      title: "VRF Sistemləri",
      text: "VRF sistemlərinin texniki xidməti və nasazlıqların aradan qaldırılması.",
      tags: ["VRF", "Diaqnostika", "Servis"],
    },
    {
      number: "03",
      icon: "⚙",
      title: "Çiller Sistemləri",
      text: "Sənaye və kommersiya obyektləri üçün chiller sistemlərinin texniki xidməti və peşəkar təmiri.",
      tags: ["Chiller", "Təmir", "Texniki xidmət"],
    },
    {
      number: "04",
      icon: "↻",
      title: "Multi Sistemlər",
      text: "Bir neçə daxili blokun vahid xarici blokla işlədiyi multi-split sistemlərin təmiri və servisi.",
      tags: ["Multi Split", "Servis", "Təmir"],
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-label">NƏ TƏKLİF EDİRİK</span>

            <h2>
              Peşəkar <span>HVAC</span> xidmətləri
            </h2>
          </div>

          <p>
            Kiçik məişət sistemlərindən böyük sənaye qurğularına qədər
            bütün HVAC ehtiyaclarınız üçün peşəkar həllər.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span className="service-number">{service.number}</span>
                <span className="service-icon">{service.icon}</span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.text}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a href="#contact" className="service-link">
                Ətraflı məlumat <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;