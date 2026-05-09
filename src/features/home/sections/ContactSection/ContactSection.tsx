export default function ContactSection() {
  return (
    <section id="contact">
      <div className="section-header center reveal" style={{ maxWidth: 1100, margin: '0 auto 3.5rem' }}>
        <span className="section-tag">Get In Touch</span>
        <h2 className="section-title">
          Contact <span style={{ color: 'var(--mango-light)' }}>Abdullah Mango Farm</span>
        </h2>
        <p className="section-sub">
          We&apos;d love to hear from you. Reach us any time via phone, WhatsApp, or social media.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-card reveal">
          <div className="contact-icon">📞</div>
          <div className="contact-label">Phone</div>
          <div className="contact-val">
            <a href="tel:+923021875681">0302 1875681</a>
            <br />
            <a href="tel:+923039140109">0303 9140109</a>
          </div>
        </div>

        <div className="contact-card reveal">
          <div className="contact-icon">💬</div>
          <div className="contact-label">WhatsApp</div>
          <div className="contact-val">
            <a href="https://wa.me/923021875681" target="_blank" rel="noreferrer">
              0302 1875681
            </a>
          </div>
        </div>

        <div className="contact-card reveal">
          <div className="contact-icon">📧</div>
          <div className="contact-label">Email</div>
          <div className="contact-val">info@abdullahmangofarm.pk</div>
        </div>

        <div className="contact-card reveal">
          <div className="contact-icon">📍</div>
          <div className="contact-label">Location</div>
          <div className="contact-val">
            Mango Orchard, Multan Road
            <br />
            Punjab, Pakistan
          </div>
        </div>
      </div>

      <div className="social-row reveal">
        <a href="https://wa.me/923021875681" className="social-btn" target="_blank" rel="noreferrer" title="WhatsApp">
          💬
        </a>
        <a
          href="https://www.instagram.com/abdullahmangofarm"
          className="social-btn"
          target="_blank"
          rel="noreferrer"
          title="Instagram"
        >
          📸
        </a>
        <a
          href="https://www.facebook.com/abdullahmangofarm"
          className="social-btn"
          target="_blank"
          rel="noreferrer"
          title="Facebook"
        >
          👍
        </a>
        <a href="tel:+923021875681" className="social-btn" title="Call">
          📞
        </a>
      </div>
    </section>
  );
}

