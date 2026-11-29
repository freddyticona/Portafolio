import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollProgressBtnProps {
  lang?: 'es' | 'en';
}

export default function ScrollProgressBtn({ lang = 'es' }: ScrollProgressBtnProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(pct);
      setVisible(scrollTop > 300);
    };
    // Sincronizar también al montar (scroll restaurado por el navegador)
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={lang === 'es' ? 'Volver arriba' : 'Scroll to top'}
      lang={lang}
      className={`scroll-progress-btn ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
    >
      <svg width="44" height="44" viewBox="0 0 44 44" className="scroll-progress-svg" aria-hidden="true">
        <circle
          cx="22" cy="22" r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="3"
        />
        <circle
          cx="22" cy="22" r={radius}
          fill="none"
          stroke="#D4AF37"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 22 22)"
          className="scroll-progress-circle"
        />
      </svg>
      <ArrowUp className="scroll-progress-icon" size={16} />
    </button>
  );
}
