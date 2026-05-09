type InstaItem = {
  gradient: string;
  emoji: string;
};

const items: InstaItem[] = [
  { gradient: 'linear-gradient(135deg,#FFD700,#FF8C00)', emoji: '🥭' },
  { gradient: 'linear-gradient(135deg,#1A7A0A,#4AB020)', emoji: '🌳' },
  { gradient: 'linear-gradient(135deg,#F39C12,#E67E22)', emoji: '🧺' },
  { gradient: 'linear-gradient(135deg,#27AE60,#2ECC71)', emoji: '🌿' },
  { gradient: 'linear-gradient(135deg,#E8B800,#F5A623)', emoji: '🏡' },
  { gradient: 'linear-gradient(135deg,#FF8C42,#D4681A)', emoji: '📦' },
];

export default function InstagramSection() {
  return (
    <section id="instagram">
      <div className="section-header center reveal">
        <span className="section-tag">Follow Us</span>
        <h2 className="section-title">
          On <span>Instagram</span>
        </h2>
        <p className="section-sub">Follow our daily farm updates, fresh harvests, and behind-the-scenes moments.</p>
      </div>

      <div className="insta-grid">
        {items.map((it, idx) => (
          <div className="insta-item reveal" key={idx} style={{ background: it.gradient, fontSize: '2.5rem' }}>
            {it.emoji}
            <div className="insta-overlay">❤️</div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <a
          href="https://www.instagram.com/abdullahmangofarm"
          target="_blank"
          rel="noreferrer"
          className="insta-follow"
        >
          📸 Follow @AbdullahMangoFarm
        </a>
      </div>
    </section>
  );
}

