import { useEffect } from 'react';

/**
 * Animaciones ligeras de aparición y contadores sin depender de GSAP (~40 KB gzip ahorrados).
 * Se re-ejecuta al cambiar de ruta SPA y respeta prefers-reduced-motion.
 */
export function useGsapAnimations(routeKey?: string) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fadeNodes = Array.from(document.querySelectorAll<HTMLElement>('.gsap-fade, .gsap-scale'));
    const counterNodes = Array.from(document.querySelectorAll<HTMLElement>('.gsap-counter'));

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      fadeNodes.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return undefined;
    }

    const animateCounter = (el: HTMLElement) => {
      if (el.dataset.counted === '1') return;
      const raw = (el.dataset.counterTarget || el.textContent || '').trim();
      el.dataset.counterTarget = raw;
      const target = parseInt(raw.replace(/[^0-9]/g, ''), 10) || 0;
      const suffix = raw.replace(/[0-9]/g, '');
      if (target === 0) return;
      el.dataset.counted = '1';

      const duration = 1200;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = `${target}${suffix}`;
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.classList.contains('gsap-counter')) {
            animateCounter(el);
          } else {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0) scale(1)';
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    fadeNodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      } else {
        el.style.opacity = '0';
        el.style.transform = el.classList.contains('gsap-scale') ? 'scale(0.95)' : 'translateY(24px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
        observer.observe(el);
      }
    });

    counterNodes.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [routeKey]);
}
