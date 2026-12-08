/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState, useRef, useCallback } from 'react';
import { MapPin, MessageCircle, AlertTriangle, Languages, X, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { CONTACT_INFO } from '../config';
import { TOURISM_PACKAGES, formatTourismPrice } from '../data/tourismPackages';
import { fitTitle, fitDescription } from '../lib/seo';

interface Props {
  lang: 'es' | 'en';
  onChangeLang: (lang: 'es' | 'en') => void;
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

type GalleryItem = { src: string; srcSet: string; altEs: string; altEn: string; placeEs: string; placeEn: string };

const HERO_SLIDES = [
  {
    src: '/images/tourism/hero-illimani-panoramica.webp',
    srcSet: '/images/tourism/hero-illimani-panoramica-1200w.webp 1200w, /images/tourism/hero-illimani-panoramica-1920w.webp 1920w',
    altEs: 'Vista panorámica del Illimani desde La Paz, Bolivia',
    altEn: 'Panoramic view of Illimani from La Paz, Bolivia',
    posDesktop: 'center 35%',
    posMobile: 'center 40%',
  },
  {
    src: '/images/tourism/paseo-calle-jaen.webp',
    srcSet: '/images/tourism/paseo-calle-jaen-600w.webp 600w, /images/tourism/paseo-calle-jaen-900w.webp 900w, /images/tourism/paseo-calle-jaen-1200w.webp 1200w',
    altEs: 'Calle Jaén en La Paz, Bolivia',
    altEn: 'Calle Jaén in La Paz, Bolivia',
    posDesktop: 'center 40%',
    posMobile: 'center 50%',
  },
  {
    src: '/images/tourism/galeria-gran-poder.webp',
    srcSet: '/images/tourism/galeria-gran-poder-900w.webp 900w, /images/tourism/galeria-gran-poder-1200w.webp 1200w',
    altEs: 'Escena urbana en Gran Poder, La Paz',
    altEn: 'Urban scene around Gran Poder, La Paz',
    posDesktop: 'center 45%',
    posMobile: 'center 50%',
  },
];

export default function TourismServicePage({ lang, onChangeLang }: Props) {
  const isEs = lang === 'es';
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\\D/g, '');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (heroPaused || reducedMotion) return;
    const t = setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(t);
  }, [heroPaused, reducedMotion]);

  const goHero = useCallback((dir: number) => {
    setHeroIdx((i) => (i + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };
  const onTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 50) {
      goHero(touchDeltaX.current < 0 ? 1 : -1);
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  const canonicalEs = 'https://freddydev.net/servicios/turismo';
  const canonicalEn = 'https://freddydev.net/en/tourism';
  const url = isEs ? canonicalEs : canonicalEn;

  useEffect(() => {
    const title = fitTitle(
      isEs
        ? 'Turistas y creadores de contenido en La Paz | Freddy Ticona'
        : 'Tourists and content creators in La Paz | Freddy Ticona'
    );
    const desc = fitDescription(
      isEs
        ? 'Sesiones de foto y video para turistas y creadores en La Paz: photo walks, reels y contenido con o sin dron. Escríbeme con tu fecha.'
        : 'Photo and video sessions for tourists and creators in La Paz: photo walks, reels and content with or without drone. Message me with your date.'
    );
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const alternates: Array<[string, string]> = [
      ['es', canonicalEs],
      ['en', canonicalEn],
      ['x-default', canonicalEs],
    ];
    alternates.forEach(([code, href]) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.setAttribute('hreflang', code);
        document.head.appendChild(link);
      }
      link.href = href;
    });
  }, [isEs, url, canonicalEs, canonicalEn]);

  const waMessage = isEs
    ? 'Hola Freddy, visito Bolivia el ___ y me interesa el paquete ___.'
    : "Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ___ package.";
  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  const switchTo = (nextLang: 'es' | 'en') => {
    if (nextLang === lang) return;
    onChangeLang(nextLang);
  };

  const galleryItems: GalleryItem[] = [
    { src: '/images/tourism/gal-lapaz-1.webp', srcSet: '/images/tourism/gal-lapaz-1-800w.webp 800w, /images/tourism/gal-lapaz-1-1200w.webp 1200w', altEs: 'Vista de La Paz', altEn: 'View of La Paz', placeEs: 'La Paz', placeEn: 'La Paz' },
    { src: '/images/tourism/gal-vl-2.webp', srcSet: '/images/tourism/gal-vl-2-800w.webp 800w, /images/tourism/gal-vl-2-1200w.webp 1200w', altEs: 'Valle de la Luna', altEn: 'Valley of the Moon', placeEs: 'Valle de la Luna', placeEn: 'Valley of the Moon' },
    { src: '/images/tourism/galeria-gran-poder.webp', srcSet: '/images/tourism/galeria-gran-poder-900w.webp 900w, /images/tourism/galeria-gran-poder-1200w.webp 1200w', altEs: 'Gran Poder', altEn: 'Gran Poder', placeEs: 'Gran Poder', placeEn: 'Gran Poder' },
    { src: '/images/tourism/gal-coroico-1.webp', srcSet: '/images/tourism/gal-coroico-1-600w.webp 600w, /images/tourism/gal-coroico-1-900w.webp 900w, /images/tourism/gal-coroico-1-1200w.webp 1200w', altEs: 'Coroico', altEn: 'Coroico', placeEs: 'Coroico', placeEn: 'Coroico' },
    { src: '/images/tourism/gal-sucre-2.webp', srcSet: '/images/tourism/gal-sucre-2-800w.webp 800w, /images/tourism/gal-sucre-2-1200w.webp 1200w', altEs: 'Sucre', altEn: 'Sucre', placeEs: 'Sucre', placeEn: 'Sucre' },
    { src: '/images/tourism/gal-santacruz-2.webp', srcSet: '/images/tourism/gal-santacruz-2-800w.webp 800w, /images/tourism/gal-santacruz-2-1200w.webp 1200w', altEs: 'Santa Cruz', altEn: 'Santa Cruz', placeEs: 'Santa Cruz', placeEn: 'Santa Cruz' },
  ];

  return (
    <div className="animate-fadeIn bg-[#0a0a0a] text-stone-100">
      {/* WhatsApp fijo en móvil */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-4 z-40 md:hidden inline-flex items-center gap-2 px-4 py-3 bg-[#25D366] text-black font-bold rounded-full shadow-lg"
        aria-label={isEs ? 'Escribir por WhatsApp' : 'Message on WhatsApp'}
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-sm">WhatsApp</span>
      </a>

      {/* HERO CARRUSEL */}
      <header className="relative w-full h-[85vh] min-h-[500px] max-h-[900px] overflow-hidden">
        <div
          className="absolute inset-0"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-700 ${idx === heroIdx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              aria-hidden={idx !== heroIdx}
            >
              <img
                src={slide.src}
                srcSet={slide.srcSet}
                sizes="100vw"
                alt={isEs ? slide.altEs : slide.altEn}
                className={`w-full h-full object-cover ${reducedMotion ? '' : 'animate-[heroZoom_6s_ease-out_forwards]'}`}
                style={{ objectPosition: undefined }}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
              {/* encuadre responsive via inline style hack not easy; use CSS classes below */}
            </div>
          ))}
        </div>
        {/* Encadre móvil/desktop overlay via separate styled imgs - simplified: use object-position classes not directly per slide in this structure; instead set via style on active */}
        <div className="absolute inset-0 pointer-events-none">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={'pos-'+idx}
              className={`absolute inset-0 ${idx === heroIdx ? 'block' : 'hidden'}`}
            >
              <style>{`#hero-img-${idx} { object-position: ${slide.posMobile}; } @media(min-width:768px){ #hero-img-${idx} { object-position: ${slide.posDesktop}; } }`}</style>
            </div>
          ))}
        </div>
        <script dangerouslySetInnerHTML={{__html:''}} />
        {/* Re-apply positions by targeting images - easier: set style on the visible img */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, idx) => (
            idx === heroIdx ? (
              <img
                key={'imgpos-'+idx}
                id={`hero-img-${idx}`}
                src={slide.src}
                alt=""
                className="hidden"
                aria-hidden
              />
            ) : null
          ))}
        </div>
        {/* Gradient overlay for text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 z-20 pointer-events-none" aria-hidden="true" />
        {/* Controls */}
        <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
          <div className="inline-flex rounded-sm border border-white/30 overflow-hidden backdrop-blur-sm bg-black/40">
            <button type="button" onClick={() => switchTo('es')} className={`px-3 py-2 text-xs font-mono font-bold tracking-widest ${isEs ? 'bg-[#c9a96e] text-black' : 'text-stone-200'}`} aria-pressed={isEs}>ES</button>
            <button type="button" onClick={() => switchTo('en')} className={`px-3 py-2 text-xs font-mono font-bold tracking-widest ${!isEs ? 'bg-[#c9a96e] text-black' : 'text-stone-200'}`} aria-pressed={!isEs}>EN</button>
          </div>
        </div>
        <button type="button" onClick={() => setHeroPaused(p => !p)} className="absolute top-4 left-4 z-30 p-2 rounded-full bg-black/50 text-white hover:bg-black/70" aria-label={heroPaused ? 'Play' : 'Pause'}>
          {heroPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
        </button>
        <button type="button" onClick={() => goHero(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/40 text-white hover:bg-black/60" aria-label="Anterior">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button type="button" onClick={() => goHero(1)} className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/40 text-white hover:bg-black/60" aria-label="Siguiente">
          <ChevronRight className="w-6 h-6" />
        </button>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button key={idx} type="button" onClick={() => setHeroIdx(idx)} className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === heroIdx ? 'bg-[#c9a96e]' : 'bg-white/50'}`} aria-label={`Slide ${idx+1}`} />
          ))}
        </div>
        {/* Text content */}
        <div className="absolute inset-x-0 bottom-0 z-30 px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
          <div className="max-w-[1100px] mx-auto">
            <div className="max-w-2xl space-y-4">
              <p className="text-[#c9a96e] font-mono text-xs md:text-sm tracking-[0.25em] uppercase">
                {isEs ? 'Turistas y creadores de contenido' : 'Tourists and content creators'}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                {isEs ? 'La Paz en fotos y video, sin perder tiempo' : 'La Paz in photos and video, without wasting time'}
              </h1>
              <p className="text-lg md:text-xl text-stone-200 leading-relaxed max-w-xl">
                {isEs ? 'Acompañamiento para viajeros y creadores que quieren contenido de calidad en La Paz: teleféricos, centro histórico y miradores.' : 'Guided sessions for travelers and creators who want quality content in La Paz: cable cars, historic downtown and viewpoints.'}
              </p>
              <p className="text-stone-300 text-base flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#c9a96e]" />
                {isEs ? 'Disponible para sesiones en La Paz. Escríbeme con tu fecha.' : 'Available for sessions in La Paz. Message me with your date.'}
              </p>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1FB855] text-black font-semibold rounded-sm mt-2">
                <MessageCircle className="w-5 h-5" />
                {isEs ? 'Escribir por WhatsApp' : 'Message on WhatsApp'}
              </a>
            </div>
          </div>
        </div>
        <style>{`@keyframes heroZoom { from { transform: scale(1); } to { transform: scale(1.08); } }`}</style>
      </header>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20 md:space-y-28 py-16 md:py-24">
        {/* PAQUETES - editorial */}
        <section className="space-y-12">
          <div className="space-y-4">
            <p className="text-[#c9a96e] font-mono text-xs tracking-[0.25em] uppercase">{isEs ? 'Paquetes' : 'Packages'}</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              {isEs ? 'Elige tu experiencia' : 'Choose your experience'}
            </h2>
            <p className="text-stone-300 text-lg max-w-2xl">{isEs ? 'Precios "desde". El costo final depende del itinerario, accesos y condiciones del día.' : '"From" prices. Final cost depends on itinerary, access and day conditions.'}</p>
          </div>

          {/* Franjas alternadas */}
          {TOURISM_PACKAGES.filter(p => p.id === 'foto-paseo-la-paz').map(pkg => {
            const title = isEs ? pkg.titleEs : pkg.titleEn;
            const duration = isEs ? pkg.durationEs : pkg.durationEn;
            const includes = isEs ? pkg.includesEs : pkg.includesEn;
            const priceLabel = formatTourismPrice(pkg, lang);
            return (
              <article key={pkg.id} className="grid md:grid-cols-5 gap-6 md:gap-10 items-center">
                <div className="md:col-span-3 relative aspect-[4/3] md:aspect-[16/10] overflow-hidden">
                  <img src="/images/tourism/paseo-calle-jaen.webp" srcSet="/images/tourism/paseo-calle-jaen-600w.webp 600w, /images/tourism/paseo-calle-jaen-900w.webp 900w, /images/tourism/paseo-calle-jaen-1200w.webp 1200w" sizes="(max-width: 768px) 100vw, 60vw" alt="" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="md:col-span-2 space-y-4">
                  <p className="text-[#c9a96e] font-mono text-xs tracking-widest uppercase">{isEs ? 'Principal' : 'Featured'}</p>
                  <h3 className="font-serif text-3xl md:text-4xl text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h3>
                  <p className="text-2xl text-[#c9a96e] font-semibold">{priceLabel}</p>
                  <p className="text-stone-400 text-sm font-mono">{duration}</p>
                  <ul className="space-y-2 text-stone-200 text-base">
                    {includes.map((item,i)=>(<li key={i} className="flex gap-2"><span className="text-[#c9a96e]">—</span>{item}</li>))}
                  </ul>
                  <a href={waHref} onClick={(e)=>{e.preventDefault();const msg=isEs?`Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.`:`Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`;window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer');}} className="inline-block mt-4 px-6 py-3 border border-[#c9a96e] text-[#c9a96e] hover:bg-[#c9a96e] hover:text-black transition-colors font-medium">{isEs?'Consultar':'Inquire'}</a>
                </div>
              </article>
            );
          })}

          {TOURISM_PACKAGES.filter(p => p.id === 'reel-viajero').map(pkg => {
            const title = isEs ? pkg.titleEs : pkg.titleEn;
            const duration = isEs ? pkg.durationEs : pkg.durationEn;
            const includes = isEs ? pkg.includesEs : pkg.includesEn;
            const priceLabel = formatTourismPrice(pkg, lang);
            return (
              <article key={pkg.id} className="grid md:grid-cols-5 gap-6 md:gap-10 items-center">
                <div className="md:col-span-2 space-y-4 md:order-1 order-2">
                  <h3 className="font-serif text-3xl md:text-4xl text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h3>
                  <p className="text-2xl text-[#c9a96e] font-semibold">{priceLabel}</p>
                  <p className="text-stone-400 text-sm font-mono">{duration}</p>
                  <ul className="space-y-2 text-stone-200 text-base">
                    {includes.map((item,i)=>(<li key={i} className="flex gap-2"><span className="text-[#c9a96e]">—</span>{item}</li>))}
                  </ul>
                  <a href={waHref} onClick={(e)=>{e.preventDefault();const msg=isEs?`Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.`:`Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`;window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer');}} className="inline-block mt-4 px-6 py-3 border border-[#c9a96e] text-[#c9a96e] hover:bg-[#c9a96e] hover:text-black transition-colors font-medium">{isEs?'Consultar':'Inquire'}</a>
                </div>
                <div className="md:col-span-3 relative aspect-[4/3] md:aspect-[16/10] overflow-hidden md:order-2 order-1">
                  <img src="/images/tourism/reel-gran-poder.webp" srcSet="/images/tourism/reel-gran-poder-480w.webp 480w, /images/tourism/reel-gran-poder-720w.webp 720w, /images/tourism/reel-gran-poder-1080w.webp 1080w" sizes="(max-width: 768px) 100vw, 60vw" alt="" className="w-full h-full object-cover" loading="lazy" />
                </div>
              </article>
            );
          })}

          {TOURISM_PACKAGES.filter(p => p.id === 'creator-day-sin-dron').map(pkg => {
            const title = isEs ? pkg.titleEs : pkg.titleEn;
            const duration = isEs ? pkg.durationEs : pkg.durationEn;
            const includes = isEs ? pkg.includesEs : pkg.includesEn;
            const priceLabel = formatTourismPrice(pkg, lang);
            return (
              <article key={pkg.id} className="grid md:grid-cols-5 gap-6 md:gap-10 items-center">
                <div className="md:col-span-3 relative aspect-[4/3] md:aspect-[16/10] overflow-hidden">
                  <img src="/images/tourism/valle-luna-copos.webp" srcSet="/images/tourism/valle-luna-copos-600w.webp 600w, /images/tourism/valle-luna-copos-900w.webp 900w, /images/tourism/valle-luna-copos-1200w.webp 1200w" sizes="(max-width: 768px) 100vw, 60vw" alt="" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="md:col-span-2 space-y-4">
                  <h3 className="font-serif text-3xl md:text-4xl text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h3>
                  <p className="text-2xl text-[#c9a96e] font-semibold">{priceLabel}</p>
                  <p className="text-stone-400 text-sm font-mono">{duration}</p>
                  <ul className="space-y-2 text-stone-200 text-base">
                    {includes.map((item,i)=>(<li key={i} className="flex gap-2"><span className="text-[#c9a96e]">—</span>{item}</li>))}
                  </ul>
                  <a href={waHref} onClick={(e)=>{e.preventDefault();const msg=isEs?`Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.`:`Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`;window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer');}} className="inline-block mt-4 px-6 py-3 border border-[#c9a96e] text-[#c9a96e] hover:bg-[#c9a96e] hover:text-black transition-colors font-medium">{isEs?'Consultar':'Inquire'}</a>
                </div>
              </article>
            );
          })}

          {/* Dron y Expedición banda final */}
          <div className="border-t border-white/10 pt-12 space-y-8">
            <p className="text-[#c9a96e] font-mono text-xs tracking-[0.25em] uppercase">{isEs ? 'Opciones avanzadas' : 'Advanced options'}</p>
            <div className="grid md:grid-cols-2 gap-8">
              {TOURISM_PACKAGES.filter(p => p.id === 'creator-day-con-dron' || p.id === 'expedicion-titicaca-uyuni').map(pkg => {
                const title = isEs ? pkg.titleEs : pkg.titleEn;
                const duration = isEs ? pkg.durationEs : pkg.durationEn;
                const includes = isEs ? pkg.includesEs : pkg.includesEn;
                const priceLabel = formatTourismPrice(pkg, lang);
                return (
                  <div key={pkg.id} className="space-y-3">
                    <h3 className="font-serif text-2xl text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h3>
                    <p className="text-xl text-[#c9a96e]">{priceLabel} <span className="text-stone-400 text-sm font-mono">· {duration}</span></p>
                    <ul className="space-y-1 text-stone-300 text-base">
                      {includes.map((item,i)=>(<li key={i}>— {item}</li>))}
                    </ul>
                    <a href={waHref} onClick={(e)=>{e.preventDefault();const msg=isEs?`Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.`:`Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`;window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer');}} className="inline-block text-[#c9a96e] underline underline-offset-4 hover:text-white transition-colors">{isEs?'Consultar por WhatsApp':'Ask on WhatsApp'}</a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section className="grid md:grid-cols-2 gap-10 md:gap-16 items-center border-t border-white/10 pt-16">
          <figure className="order-1">
            <img src="/images/tourism/about-illimani-sentado.webp" srcSet="/images/tourism/about-illimani-sentado-600w.webp 600w, /images/tourism/about-illimani-sentado-900w.webp 900w, /images/tourism/about-illimani-sentado-1200w.webp 1200w" sizes="(max-width: 768px) 100vw, 50vw" alt={isEs?'Freddy Ticona en La Paz':'Freddy Ticona in La Paz'} className="w-full h-auto object-cover" loading="lazy" />
          </figure>
          <div className="order-2 space-y-6">
            <p className="text-[#c9a96e] font-mono text-xs tracking-[0.25em] uppercase">{isEs?'Sobre mí':'About me'}</p>
            <blockquote className="font-serif text-2xl md:text-3xl text-white leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              {isEs ? 'Te ayudo a llevarte de La Paz fotos y videos que se sienten como el viaje.' : 'I help you take home photos and videos that feel like the trip.'}
            </blockquote>
            <p className="text-stone-300 text-lg leading-relaxed">{isEs ? 'Soy Freddy Ticona, realizador audiovisual en La Paz. Rutas claras, tiempos bien usados y contenido listo para redes.' : 'I am Freddy Ticona, an audiovisual creator in La Paz. Clear routes, good timing, and social-ready content.'}</p>
          </div>
        </section>

        {/* GALERÍA carrusel horizontal */}
        <section className="space-y-6 border-t border-white/10 pt-16">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-[#c9a96e] font-mono text-xs tracking-[0.25em] uppercase">{isEs?'Lugares':'Places'}</p>
              <h2 className="font-serif text-3xl md:text-4xl text-white mt-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{isEs?'Destinos':'Destinations'}</h2>
            </div>
            <p className="text-stone-400 text-sm max-w-md">{isEs?'Paquetes en La Paz; otros destinos se coordinan y cotizan aparte.':'Packages in La Paz; other destinations arranged and quoted separately.'}</p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
            {galleryItems.map((item, idx) => (
              <button key={idx} type="button" onClick={() => setLightbox(item)} className="flex-shrink-0 w-[75vw] sm:w-[55vw] md:w-[38vw] lg:w-[30vw] snap-start text-left group">
                <div className="aspect-[4/5] overflow-hidden bg-stone-900">
                  <img src={item.src} srcSet={item.srcSet} sizes="(max-width: 768px) 75vw, 38vw" alt={isEs?item.altEs:item.altEn} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <p className="mt-3 text-stone-300 text-sm tracking-wide">{isEs?item.placeEs:item.placeEn}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Notas */}
        <section className="space-y-4 border-t border-white/10 pt-16">
          <h2 className="font-serif text-2xl text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{isEs?'Notas importantes':'Important notes'}</h2>
          <ul className="space-y-3 text-stone-300 text-base">
            <li className="flex gap-3"><AlertTriangle className="w-5 h-5 text-[#c9a96e] shrink-0"/><span>{isEs?'Transporte, entradas y alimentación no están incluidos.':'Transport, entrance fees and meals are not included.'}</span></li>
            <li className="flex gap-3"><span className="text-[#c9a96e]">✈</span><span>{isEs?'Tomas con dron sujetas a autorización DGAC, ubicación y clima.':'Drone shots subject to DGAC authorization, location and weather.'}</span></li>
          </ul>
          {!isEs && (<p className="flex gap-3 text-stone-300 text-base"><Languages className="w-5 h-5 text-[#c9a96e] shrink-0"/>I speak Spanish. We can chat in English by WhatsApp using a translator.</p>)}
        </section>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button type="button" className="absolute top-4 right-4 text-white hover:text-[#c9a96e]" onClick={() => setLightbox(null)} aria-label="Close"><X className="w-8 h-8"/></button>
          <figure className="max-w-5xl max-h-[90vh] w-full" onClick={(e)=>e.stopPropagation()}>
            <img src={lightbox.src} srcSet={lightbox.srcSet} sizes="100vw" alt={isEs?lightbox.altEs:lightbox.altEn} className="w-full max-h-[85vh] object-contain mx-auto" />
            <figcaption className="text-center text-stone-300 mt-3">{isEs?lightbox.placeEs:lightbox.placeEn}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
