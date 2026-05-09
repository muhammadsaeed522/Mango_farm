import { useEffect } from 'react';

export function useActiveSectionHighlight() {
  useEffect(() => {
    const onScroll = () => {
      const sections = document.querySelectorAll<HTMLElement>('section[id]');
      const scrollY = window.scrollY;

      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop - 100) {
          document.querySelectorAll<HTMLAnchorElement>('.nav-links a').forEach((a) => {
            a.style.color = '';
            if (a.getAttribute('href') === `/#${sec.id}`) a.style.color = 'var(--mango)';
            if (a.getAttribute('href') === `#${sec.id}`) a.style.color = 'var(--mango)';
          });
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}

