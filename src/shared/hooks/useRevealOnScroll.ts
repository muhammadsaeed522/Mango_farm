import { useEffect } from 'react';

export function useRevealOnScroll() {
  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>('.reveal');
    if (reveals.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            window.setTimeout(() => (e.target as HTMLElement).classList.add('visible'), i * 80);
          }
        });
      },
      { threshold: 0.1 },
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

