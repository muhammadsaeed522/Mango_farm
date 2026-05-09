import { Link } from 'react-router-dom';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileMenu({ isOpen, onClose }: Props) {
  return (
    <div className={`mobile-menu${isOpen ? ' open' : ''}`} id="mobileMenu">
      <button className="mobile-close" onClick={onClose} aria-label="Close menu">
        ✕
      </button>
      <Link to="/#about" onClick={onClose}>
        About
      </Link>
      <Link to="/#varieties" onClick={onClose}>
        Varieties
      </Link>
      <Link to="/#why" onClick={onClose}>
        Why Us
      </Link>
      <Link to="/#gallery" onClick={onClose}>
        Gallery
      </Link>
      <Link to="/#reviews" onClick={onClose}>
        Reviews
      </Link>
      <Link to="/#order" onClick={onClose}>
        Order Now
      </Link>
      <Link to="/#contact" onClick={onClose}>
        Contact
      </Link>
    </div>
  );
}

