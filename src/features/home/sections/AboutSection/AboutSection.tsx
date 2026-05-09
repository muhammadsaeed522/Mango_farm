export default function AboutSection() {
  return (
    <section id="about">
      <div className="about-wrap">
        <div className="about-visual reveal">
          <div className="about-img-main">🌳</div>
          <div className="about-badge-card">
            <div className="about-badge-icon">🏆</div>
            <div className="about-badge-text">
              <strong>Premium</strong>
              Quality Certified
            </div>
          </div>
        </div>

        <div className="reveal">
          <div className="section-header">
            <span className="section-tag">Our Story</span>
            <h2 className="section-title">
              Family-Owned. <span>Naturally Grown.</span> Pure Quality.
            </h2>
            <p className="section-sub">
              For nearly three decades, the Abdullah family has cultivated some of Pakistan&apos;s finest mangoes on our lush farm. Every fruit is grown with love,
              harvested fresh, and packed with care before reaching your home.
            </p>
          </div>

          <div className="about-features">
            <div className="about-feat">
              <div className="about-feat-icon">👨‍👩‍👧‍👦</div>
              <div>
                <h4>Family Owned Since 1995</h4>
                <p>A trusted name across Pakistan, passed down with pride through generations.</p>
              </div>
            </div>
            <div className="about-feat">
              <div className="about-feat-icon">🌿</div>
              <div>
                <h4>100% Naturally Grown</h4>
                <p>No harmful chemicals. Pure, organic farming practices for the safest fruit.</p>
              </div>
            </div>
            <div className="about-feat">
              <div className="about-feat-icon">📦</div>
              <div>
                <h4>Freshly Harvested &amp; Carefully Packed</h4>
                <p>Picked at peak ripeness and handled with hygiene from farm to delivery.</p>
              </div>
            </div>
            <div className="about-feat">
              <div className="about-feat-icon">🚚</div>
              <div>
                <h4>Nationwide Delivery Across Pakistan</h4>
                <p>We ship to all major cities. Fresh mangoes arrive safely at your door.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

