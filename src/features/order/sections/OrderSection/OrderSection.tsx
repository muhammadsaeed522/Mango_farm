import { useMemo, useState } from 'react';
import { openOrderWhatsApp, type OrderDraft } from '../../utils/whatsapp';

const varieties = ['Chaunsa', 'Anwar Ratol', 'Sindhri', 'Langra', 'Dusehri', 'Mixed Box'] as const;

export default function OrderSection() {
  const [draft, setDraft] = useState<OrderDraft>({
    name: '',
    phone: '',
    city: '',
    variety: '',
    qty: '',
    message: '',
  });

  const onSubmit = () => openOrderWhatsApp(draft);

  const onChange = useMemo(
    () => ({
      name: (v: string) => setDraft((d) => ({ ...d, name: v })),
      phone: (v: string) => setDraft((d) => ({ ...d, phone: v })),
      city: (v: string) => setDraft((d) => ({ ...d, city: v })),
      variety: (v: string) => setDraft((d) => ({ ...d, variety: v })),
      qty: (v: string) => setDraft((d) => ({ ...d, qty: v })),
      message: (v: string) => setDraft((d) => ({ ...d, message: v })),
    }),
    [],
  );

  return (
    <section id="order">
      <div className="order-wrap">
        <div className="order-info reveal">
          <h2>
            Order Your <span>Fresh Mangoes</span> Today
          </h2>
          <p>
            Fill the form or reach out directly on WhatsApp for the fastest response. We accept bulk orders, gifting boxes, and home delivery across all of Pakistan.
          </p>
          <a
            href="https://wa.me/923021875681?text=Hello! I want to order mangoes from Abdullah Mango Farm."
            className="order-wa-btn"
            target="_blank"
            rel="noreferrer"
          >
            <span>💬</span> Order on WhatsApp
          </a>
          <div style={{ marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: '1.3rem' }}>📞</span>
              <span style={{ fontWeight: 600, color: 'var(--grove)' }}>03021875681</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '1.3rem' }}>📱</span>
              <span style={{ fontWeight: 600, color: 'var(--grove)' }}>03039140109</span>
            </div>
          </div>
        </div>

        <div className="order-form reveal">
          <h3>📋 Place Your Order</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Your Name"
                value={draft.name}
                onChange={(e) => onChange.name(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="03XX XXXXXXX"
                value={draft.phone}
                onChange={(e) => onChange.phone(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                placeholder="Your City"
                value={draft.city}
                onChange={(e) => onChange.city(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Mango Variety</label>
              <select value={draft.variety} onChange={(e) => onChange.variety(e.target.value)}>
                <option value="">Select Variety</option>
                {varieties.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Quantity (Boxes / KG)</label>
            <input
              type="text"
              placeholder="e.g. 2 Boxes or 10 KG"
              value={draft.qty}
              onChange={(e) => onChange.qty(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Message / Special Request</label>
            <textarea
              placeholder="Any special instructions or gift message..."
              value={draft.message}
              onChange={(e) => onChange.message(e.target.value)}
            />
          </div>

          <button className="btn-submit" type="button" onClick={onSubmit}>
            🥭 Send Order via WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}

