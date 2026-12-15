/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import SizedImg from './SizedImg';
import { Award, Play, ChevronDown, Sparkles, MessageCircle } from 'lucide-react';
import { SERVICES_PRICING, formatServicePrice } from '../config';

interface CinematicHeroProps {
  onPortfolioClick: () => void;
  onCvClick: () => void;
  onWhatsAppClick?: () => void;
  lang?: 'es' | 'en';
  t?: any;
}

export default function CinematicHero({ onPortfolioClick, onCvClick, onWhatsAppClick, lang = 'es', t }: CinematicHeroProps) {
  const [activePhoto, setActivePhoto] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const heroPhotos = [
    {
      src: '/images/behind-scenes/HERO_AUDIO.WEBP',
      mobileSrc: '/images/behind-scenes/HERO_AUDIO-mobile.webp',
      alt: lang === 'es' ? 'Freddy Ticona en la consola de audio durante una transmisión' : 'Freddy Ticona at the audio console during a broadcast'
    },
    {
      src: '/images/behind-scenes/HERO_BANDERAS.WEBP',
      mobileSrc: '/images/behind-scenes/HERO_BANDERAS-mobile.webp',
      alt: lang === 'es' ? 'Freddy Ticona junto a un colega frente a banderas de Bolivia' : 'Freddy Ticona with a colleague in front of Bolivian flags'
    },
    {
      src: '/images/behind-scenes/HERO_TANQUES.WEBP',
      mobileSrc: '/images/behind-scenes/HERO_TANQUES-mobile.webp',
      alt: lang === 'es' ? 'Cámara en campo frente a tanques de gas' : 'Field camera in front of gas tanks'
    },
    {
      src: '/images/behind-scenes/HERO_CAMPO_INDUSTRIAL.WEBP',
      mobileSrc: '/images/behind-scenes/HERO_CAMPO_INDUSTRIAL-mobile.webp',
      alt: lang === 'es' ? 'Freddy Ticona en una cobertura en campo' : 'Freddy Ticona on a field coverage'
    },
    {
      src: '/images/behind-scenes/HERO_EMBARCACION.WEBP',
      mobileSrc: '/images/behind-scenes/HERO_EMBARCACION-mobile.webp',
      alt: lang === 'es' ? 'Freddy Ticona con su cámara a bordo de una embarcación' : 'Freddy Ticona with his camera on board a boat'
    }
  ];

  // Carrusel de fondo. Se detiene con prefers-reduced-motion y al salir de pantalla.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActivePhoto(index => (index + 1) % heroPhotos.length);
      }
    }, 4500);
    return () => window.clearInterval(interval);
  }, [heroPhotos.length]);

  // Ocultar placeholder HTML estático (LCP instantáneo) cuando React monta
  useEffect(() => {
    const el = document.getElementById('hero-placeholder');
    if (el) el.style.display = 'none';
  }, []);

  const heroContent = {
    es: {
      badge: 'La Paz, Bolivia · Premio Nacional Eduardo Abaroa 2017',
      title: 'Producción Documental, Cobertura 4K y Fixer en Bolivia',
      subtitle: 'Freddy Ticona Guzmán · Periodista Audiovisual & Workflow Lab IA',
      experience: '+15 años en TV, documentales y terreno',
      slogan: 'Ayudo a productoras extranjeras, medios y organizaciones a filmar en los Andes, el Altiplano y la Amazonía con rigor periodístico, cobertura 4K/Full HD y herramientas propias de IA local para entregas rápidas y privadas.',
      ctaPortfolio: 'Ver Portafolio y Showreel',
      ctaWhatsApp: 'Cotizar Rodaje / Fixer',
      ctaCv: 'Trayectoria y CV',
      trustedLabel: 'Trayectoria en medios',
      explore: 'Explorar'
    },
    en: {
      badge: 'La Paz, Bolivia · National Journalism Award Winner',
      title: 'Documentary Producer, 4K Filmmaker & Local Fixer in Bolivia',
      subtitle: 'Freddy Ticona Guzmán · Audiovisual Journalist & AI Workflow Lab',
      experience: '15+ years in broadcast TV & field production',
      slogan: 'I help international crews, media outlets, and NGOs film across the Andes, Altiplano, and Bolivian Amazon with field-tested logistics, 4K/HD capture, and custom local-AI post-production pipelines.',
      ctaPortfolio: 'View Portfolio & Showreel',
      ctaWhatsApp: 'Quote Shoot / Fixer',
      ctaCv: 'Resume & Credentials',
      trustedLabel: 'Broadcast track record',
      explore: 'Explore'
    }
  };

  const content = heroContent[lang];

  const broadcastCredentials = [
    'Bolivia TV',
    'Abya Yala TV',
    'Red Uno',
    'RTP',
    lang === 'es' ? 'Cobertura 4K / Full HD' : '4K / Full HD Crew',
  ];

  const heroServices = ['reel-vertical', 'cobertura-evento', 'reportaje-impacto']
    .map(id => SERVICES_PRICING.find(service => service.id === id))
    .filter((service): service is (typeof SERVICES_PRICING)[number] => Boolean(service))
    .sort((a, b) => a.basePrice - b.basePrice);

  return (
    <div
      ref={heroRef}
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 md:py-20"
      style={{
        perspective: '1000px'
      }}
    >
      {/* Background cinematográfico sin re-renders en scroll/mousemove */}
      <div className="absolute inset-0 z-0 brightness-[0.35] saturate-[0.95]">
        {heroPhotos.map((photo, index) => (
          <SizedImg
            key={photo.src}
            src={photo.src}
            srcSet={`${photo.mobileSrc} 768w, ${photo.src} 1920w`}
            sizes="100vw"
            alt={photo.alt}
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out"
            style={{ opacity: index === activePhoto ? 1 : 0 }}
            fetchPriority={index === 0 ? 'high' : undefined}
            loading={index === 0 ? undefined : 'lazy'}
            width={1920}
            height={1080}
            decoding="async"
          />
        ))}

        {/* Gradientes superpuestos */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]/85" />
      </div>

      {/* Hero Content — jerarquía clara: Badge -> H1 -> Subtítulo + Slogan -> CTAs -> Credenciales */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
        {/* Award & Location Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-gold/10 border border-gold/30 text-gold text-xs font-mono font-bold tracking-widest uppercase shadow-xl backdrop-blur-sm">
          <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{content.badge}</span>
        </div>

        {/* Título principal orientado a intención de búsqueda y propuesta de valor */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white font-display leading-[1.08] text-balance">
            {content.title}
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 font-mono text-xs sm:text-sm md:text-base text-gold font-bold tracking-wider uppercase">
            <span>{content.subtitle}</span>
            <span className="hidden sm:inline text-stone-500" aria-hidden="true">•</span>
            <span className="text-stone-200 font-normal text-xs md:text-sm normal-case tracking-normal">
              {content.experience}
            </span>
          </div>

          {/* Propuesta de valor visible inmediatamente (sin opacity: 0 ni retrasos) */}
          <p className="max-w-3xl mx-auto text-stone-200 text-sm sm:text-base md:text-lg leading-relaxed font-light font-sans text-pretty">
            {content.slogan}
          </p>
        </div>

        {/* CTA principal con jerarquía de agencia */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-1">
          <button
            type="button"
            onClick={onPortfolioClick}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gold hover:bg-gold-hover text-black font-bold rounded-sm text-sm transition-colors duration-200 cursor-pointer shadow-lg shadow-gold/15"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            {content.ctaPortfolio}
          </button>

          {onWhatsAppClick && (
            <button
              type="button"
              onClick={onWhatsAppClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1FB855] text-black font-bold rounded-sm text-sm transition-colors duration-200 cursor-pointer shadow-lg shadow-emerald-950/30"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {content.ctaWhatsApp}
            </button>
          )}

          <button
            type="button"
            onClick={onCvClick}
            className="inline-flex items-center justify-center px-4 py-3 text-stone-200 hover:text-gold font-semibold rounded-sm text-sm border border-white/15 hover:border-gold/50 bg-black/30 backdrop-blur-sm transition-colors duration-200 cursor-pointer"
          >
            {content.ctaCv}
          </button>
        </div>

        {/* Credenciales reales de televisión y producción (alto contraste WCAG AA) */}
        <div className="flex flex-col items-center justify-center gap-2.5 pt-3 sm:flex-row sm:gap-4">
          <span className="text-[11px] font-mono tracking-widest text-stone-300 uppercase">
            {content.trustedLabel}:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {broadcastCredentials.map((cred) => (
              <span
                key={cred}
                className="px-2.5 py-1 rounded-sm bg-black/50 border border-white/15 text-[11px] font-mono font-semibold text-stone-200 backdrop-blur-sm"
              >
                {cred}
              </span>
            ))}
          </div>
        </div>

        {/* Accesos rápidos a paquetes */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-300 mr-1">
            {lang === 'es' ? 'Desde:' : 'Starting at:'}
          </span>
          {heroServices.map(service => (
            <a
              key={service.id}
              href={`/servicios/${service.id}`}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-sm bg-black/50 border border-white/15 backdrop-blur-sm hover:border-gold/50 transition-colors"
            >
              <span className="text-xs text-stone-200">
                {lang === 'es' ? service.nameEs : service.nameEn}
              </span>
              <span className="text-xs font-mono font-bold text-gold">
                {formatServicePrice(service.basePrice, service.currency, lang).primary}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator discreto */}
      <div className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 z-10 opacity-80">
        <span className="text-[10px] font-mono tracking-widest text-stone-300 uppercase">
          {content.explore}
        </span>
        <div className="relative w-5 h-8 border border-gold/40 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-1.5 bg-gold rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  );
}
