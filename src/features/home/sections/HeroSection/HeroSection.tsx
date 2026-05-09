import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section id="hero">
      <div className="hero-bg" />
      <svg className="hero-trees" viewBox="0 0 1400 700" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <ellipse cx="100" cy="550" rx="90" ry="130" fill="#1a5c10" />
        <rect x="88" y="550" width="24" height="120" fill="#4a2c0a" />
        <ellipse cx="250" cy="500" rx="110" ry="150" fill="#1f6b12" />
        <rect x="236" y="500" width="28" height="150" fill="#5a3a10" />
        <ellipse cx="1100" cy="520" rx="95" ry="135" fill="#1a5c10" />
        <rect x="1088" y="520" width="24" height="130" fill="#4a2c0a" />
        <ellipse cx="1300" cy="480" rx="120" ry="160" fill="#1f6b12" />
        <rect x="1286" y="480" width="28" height="180" fill="#5a3a10" />
        <ellipse cx="700" cy="650" rx="80" ry="110" fill="#1a5c10" opacity="0.6" />
        <rect x="690" y="650" width="20" height="100" fill="#4a2c0a" opacity="0.6" />
        <ellipse cx="380" cy="580" rx="60" ry="85" fill="#24751a" opacity="0.5" />
        <ellipse cx="980" cy="560" rx="70" ry="95" fill="#24751a" opacity="0.5" />
        <ellipse cx="700" cy="720" rx="800" ry="80" fill="#0d3a08" opacity="0.5" />
      </svg>

      <div className="hero-mangos-float">
        <div className="m1">🥭</div>
        <div className="m2">🌿</div>
        <div className="m3">🌱</div>
      </div>

      <div className="hero-content">
        <div className="hero-badge">🇵🇰 Pakistan's Finest Mango Farm</div>
        <h1 className="hero-title">
          Fresh Mangoes Direct From <em>Abdullah Mango Farm</em>
        </h1>
        <p className="hero-subtitle">
          Naturally grown, farm-fresh, juicy mangoes delivered with premium quality straight from our orchards to your doorstep.
        </p>
        <div className="hero-btns">
          <Link to="/#order" className="btn-primary">
            🛒 Order Now
          </Link>
          <Link to="/#contact" className="btn-outline">
            📞 Contact Us
          </Link>
        </div>
      </div>

      <div className="hero-scroll">
        Scroll<div className="scroll-line" />
      </div>
    </section>
  );
}

