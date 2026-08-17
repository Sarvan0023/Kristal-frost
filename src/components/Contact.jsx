const Contact = () => {
  return (
    <section
      id="contact"
      style={{
        minHeight: "600px",
        padding: "120px 0",
        background: "#07131e",
        color: "white",
      }}
    >
      <div
        style={{
          width: "min(1200px, calc(100% - 48px))",
          margin: "0 auto",
        }}
      >
        <p style={{ color: "#63d2ff", letterSpacing: "3px" }}>
          ƏLAQƏ
        </p>

        <h2
          style={{
            fontSize: "60px",
            marginTop: "20px",
          }}
        >
          Bizimlə əlaqə saxla.
        </h2>

        <p
          style={{
            color: "#8da0ad",
            maxWidth: "600px",
            marginTop: "20px",
            lineHeight: "1.8",
          }}
        >
          Kondisioner, VRF , Çiller və Multi sistemləri ilə bağlı
          xidmət üçün bizimlə əlaqə saxlayın.
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "40px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="tel:+994703170608"
            style={{
              padding: "18px 25px",
              borderRadius: "10px",
              background: "#102b3d",
              color: "white",
              textDecoration: "none",
            }}
          >
            ☎ +994 70 317 06 08
          </a>

          <a
            href="https://wa.me/994703170608"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "18px 25px",
              borderRadius: "10px",
              background: "#15945b",
              color: "white",
              textDecoration: "none",
            }}
          >
            WhatsApp ilə yaz
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;