import { useEffect } from 'react';

function animateCounter(el: HTMLElement, target: number, suffix = '') {
  let current = 0;
  const step = target / 60;
  const timer = window.setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      window.clearInterval(timer);
    }
    el.textContent = `${Math.floor(current).toLocaleString()}${suffix}`;
  }, 25);
}

export function useStatsCounter() {
  useEffect(() => {
    const statsBar = document.querySelector<HTMLElement>('.stats-bar');
    if (!statsBar) return;

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        document.querySelectorAll<HTMLElement>('[data-target]').forEach((el) => {
          const t = parseInt(el.getAttribute('data-target') ?? '0', 10);
          const suffix = t >= 1 ? '+' : '';
          animateCounter(el, t, suffix);
        });
        statsObserver.disconnect();
      });
    });

    statsObserver.observe(statsBar);
    return () => statsObserver.disconnect();
  }, []);
}

