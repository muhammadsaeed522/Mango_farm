const whyCards = [
  { icon: '🌱', title: 'Farm Fresh Quality', desc: 'Harvested fresh every morning — you taste the difference with every bite.' },
  { icon: '🌿', title: 'Organic Farming', desc: 'No harmful pesticides. Grown the natural way for a healthier, purer fruit.' },
  { icon: '⚡', title: 'Fast Delivery', desc: 'Express shipping across Pakistan. Fresh mangoes arrive within 24–48 hrs.' },
  { icon: '🧴', title: 'Hygienic Packing', desc: 'Individually handled, carefully packed in premium boxes to prevent bruising.' },
  { icon: '👑', title: 'Premium Taste', desc: 'Only the finest, ripest mangoes make it into our boxes — we guarantee it.' },
  { icon: '❤️', title: 'Customer Satisfaction', desc: '15,000+ happy customers across Pakistan trust Abdullah Mango Farm.' },
];

export default function WhySection() {
  return (
    <section id="why">
      <div className="section-header center reveal" style={{ maxWidth: 1200, margin: '0 auto 4rem' }}>
        <span className="section-tag">Our Promise</span>
        <h2 className="section-title">
          Why Choose <span style={{ color: 'var(--mango-light)' }}>Abdullah Mango Farm?</span>
        </h2>
        <p className="section-sub" style={{ color: 'rgba(255,255,255,0.7)' }}>
          We believe quality is not a promise — it&apos;s a practice. Every mango we grow and deliver reflects our unwavering commitment.
        </p>
      </div>

      <div className="why-grid">
        {whyCards.map((c) => (
          <div className="why-card reveal" key={c.title}>
            <div className="why-icon">{c.icon}</div>
            <div className="why-title">{c.title}</div>
            <div className="why-desc">{c.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

