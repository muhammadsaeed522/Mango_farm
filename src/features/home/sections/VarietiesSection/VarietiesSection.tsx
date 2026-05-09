import { mangoVarieties } from '../../data/varieties';

const WA_NUMBER = '923021875681';

export default function VarietiesSection() {
  return (
    <section id="varieties">
      <div className="section-header center reveal">
        <span className="section-tag">Our Collection</span>
        <h2 className="section-title">
          Premium <span>Mango Varieties</span>
        </h2>
        <p className="section-sub">
          We grow Pakistan&apos;s most celebrated mango varieties, each with its own distinct flavor, sweetness, and seasonal charm.
        </p>
      </div>

      <div className="varieties-grid">
        {mangoVarieties.map((v) => (
          <div className="variety-card reveal" key={v.name}>
            <div className="variety-img" style={{ background: v.gradient }}>
              🥭
              <span className="variety-badge">{v.badge}</span>
            </div>
            <div className="variety-body">
              <div className="variety-name">{v.name}</div>
              <div className="variety-desc">{v.desc}</div>

              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700, marginBottom: 4 }}>SWEETNESS</div>
              <div className="sweetness-bar">
                <div className="sweetness-fill" style={{ width: `${v.sweetnessPercent}%` }} />
              </div>

              <div className="variety-meta">
                <div className="variety-meta-item">
                  <span className="variety-meta-label">Season</span>
                  <span className="variety-meta-val">{v.season}</span>
                </div>
                <div className="variety-meta-item">
                  <span className="variety-meta-label">Origin</span>
                  <span className="variety-meta-val">{v.origin}</span>
                </div>
              </div>

              <div className="variety-price">
                <span>
                  On Request<small>/Box</small>
                </span>
                <button
                  className="btn-order-sm"
                  type="button"
                  onClick={() => window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(v.whatsappText)}`, '_blank')}
                >
                  Order
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

