import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-brand-name">🥭 Abdullah Mango Farm</div>
          <p className="footer-brand-desc">
            Pakistan's most trusted family-owned mango farm since 1995. Delivering naturally grown, farm-fresh mangoes
            straight to your doorstep with love and care.
          </p>
          <div
            style={{
              marginTop: '1.2rem',
              color: 'var(--mango)',
              fontStyle: 'italic',
              fontFamily: "'Playfair Display',serif",
              fontSize: '0.95rem',
            }}
          >
            "Taste the difference. Taste nature."
          </div>
        </div>

        <div>
          <div className="footer-col-title">Quick Links</div>
          <ul className="footer-links">
            <li>
              <Link to="/#about">About Us</Link>
            </li>
            <li>
              <Link to="/#varieties">Mango Varieties</Link>
            </li>
            <li>
              <Link to="/#why">Why Choose Us</Link>
            </li>
            <li>
              <Link to="/#gallery">Gallery</Link>
            </li>
            <li>
              <Link to="/#reviews">Reviews</Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="footer-col-title">Varieties</div>
          <ul className="footer-links">
            <li>
              <Link to="/#varieties">Chaunsa</Link>
            </li>
            <li>
              <Link to="/#varieties">Anwar Ratol</Link>
            </li>
            <li>
              <Link to="/#varieties">Sindhri</Link>
            </li>
            <li>
              <Link to="/#varieties">Langra</Link>
            </li>
            <li>
              <Link to="/#varieties">Dusehri</Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="footer-col-title">Contact</div>
          <ul className="footer-links">
            <li>
              <a href="tel:+923021875681">0302 1875681</a>
            </li>
            <li>
              <a href="tel:+923039140109">0303 9140109</a>
            </li>
            <li>
              <a href="https://wa.me/923021875681" target="_blank" rel="noreferrer">
                WhatsApp Order
              </a>
            </li>
            <li>
              <Link to="/#contact">Farm Location</Link>
            </li>
            <li>
              <Link to="/#order">Place Order</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div>© 2025 Abdullah Mango Farm. All rights reserved.</div>
        <div className="footer-tagline">🥭 Fresh From Abdullah Mango Farm</div>
        <div>Made with ❤️ in Pakistan 🇵🇰</div>
      </div>
    </footer>
  );
}

