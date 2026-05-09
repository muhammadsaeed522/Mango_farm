import { Link } from 'react-router-dom';
import { useNavbarScrolled } from '../../hooks/useNavbarScrolled';
import { useActiveSectionHighlight } from '../../hooks/useActiveSectionHighlight';

type Props = {
  onOpenMobileMenu: () => void;
};

export default function Navbar({ onOpenMobileMenu }: Props) {
  const isScrolled = useNavbarScrolled();
  useActiveSectionHighlight();

  return (
    <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
      <Link to="/" className="nav-logo" aria-label="Abdullah Mango Farm">
        <span className="nav-logo-icon">🥭</span>
        <span className="nav-logo-text">
          Abdullah Mango Farm
          <span className="nav-logo-sub">Since 1995 · Pakistan</span>
        </span>
      </Link>

      <ul className="nav-links">
        <li>
          <Link to="/#about">About</Link>
        </li>
        <li>
          <Link to="/#varieties">Varieties</Link>
        </li>
        <li>
          <Link to="/#why">Why Us</Link>
        </li>
        <li>
          <Link to="/#gallery">Gallery</Link>
        </li>
        <li>
          <Link to="/#reviews">Reviews</Link>
        </li>
        <li>
          <Link to="/#contact">Contact</Link>
        </li>
        <li>
          <Link to="/#order" className="nav-cta">
            Order Now 🛒
          </Link>
        </li>
      </ul>

      <button className="hamburger" onClick={onOpenMobileMenu} aria-label="Menu">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

