import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import HomePage from './pages/HomePage/HomePage';

function ScrollToHash() {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const el = document.getElementById(id);
    if (!el) return;
    // Keep the original behavior: slightly offset for fixed nav.
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }, [location.hash, location.pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* "Pages" that preserve the exact one-page design by routing + scrolling */}
        <Route path="/about" element={<Navigate to="/#about" replace />} />
        <Route path="/varieties" element={<Navigate to="/#varieties" replace />} />
        <Route path="/why" element={<Navigate to="/#why" replace />} />
        <Route path="/gallery" element={<Navigate to="/#gallery" replace />} />
        <Route path="/reviews" element={<Navigate to="/#reviews" replace />} />
        <Route path="/order" element={<Navigate to="/#order" replace />} />
        <Route path="/instagram" element={<Navigate to="/#instagram" replace />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

