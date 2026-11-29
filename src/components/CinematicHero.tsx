/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import SizedImg from './SizedImg';
import { Award, Play, ChevronDown, Sparkles, MessageCircle } from 'lucide-react';
import { SERVICES_PRICING } from '../config';

interface CinematicHeroProps {
  onPortfolioClick: () => void;
  onCvClick: () => void;
  onWhatsAppClick?: () => void;
  lang?: 'es' | 'en';
  t?: any;
}

export default function CinematicHero({ onPortfolioClick, onCvClick, onWhatsAppClick, lang = 'es', t }: CinematicHeroProps) {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activePhoto, setActivePhoto] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const heroPhotos = [
    {
      src: '/images/behind-scenes/HERO_AUDIO.WEBP',
      alt: lang === 'es' ? 'Freddy Ticona en la consola de audio durante una transmisión' : 'Freddy Ticona at the audio console during a broadcast'
    },
    {
      src: '/images/behind-scenes/HERO_BANDERAS.WEBP',
      alt: lang === 'es' ? 'Freddy Ticona junto a un colega frente a banderas de Bolivia' : 'Freddy Ticona with a colleague in front of Bolivian flags'
    },
    {
      src: '/images/behind-scenes/HERO_TANQUES.WEBP',
      alt: lang === 'es' ? 'Cámara en campo frente a tanques de gas' : 'Field camera in front of gas tanks'
    },
    {
      src: '/images/behind-scenes/HERO_CAMPO_INDUSTRIAL.WEBP',
      alt: lang === 'es' ? 'Freddy Ticona en una cobertura en campo' : 'Freddy Ticona on a field coverage'
    },
    {
      src: '/images/behind-scenes/HERO_EMBARCACION.WEBP',
      alt: lang === 'es' ? 'Freddy Ticona con su cámara a bordo de una embarcación' : 'Freddy Ticona with his camera on board a boat'
    }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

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
      badge: 'Premio Eduardo Abaroa 2017',
      title: 'Freddy Ticona Guzmán',
      subtitle: 'Camarógrafo • Realizador Audiovisual',
      experience: '+15 años de experiencia',
      slogan: 'Capturando la esencia de Bolivia a través del lente. Documentales, televisión y contenido visual con impacto humano.',
      ctaPortfolio: 'Ver Portafolio',
      ctaWhatsApp: 'Cotizar por WhatsApp',
      ctaCv: 'Mi Trayectoria',
      explore: 'Explorar'
    },
    en: {
      badge: 'Eduardo Abaroa Award 2017',
      title: 'Freddy Ticona Guzmán',
      subtitle: 'Cameraman • Video Producer',
      experience: '+15 years experience',
      slogan: 'Capturing the essence of Bolivia through the lens. Documentaries, television and visual content with human impact.',
      ctaPortfolio: 'View Portfolio',
      ctaWhatsApp: 'Get a quote on WhatsApp',
      ctaCv: 'My Journey',
      explore: 'Explore'
    }
  };

  const content = heroContent[lang];

  const heroServices = ['reel-vertical', 'cobertura-evento', 'reportaje-impacto']
    .map(id => SERVICES_PRICING.find(service => service.id === id))
    .filter((service): service is (typeof SERVICES_PRICING)[number] => Boolean(service))
    .sort((a, b) => a.basePrice - b.basePrice);

  return (
    <div
      ref={heroRef}
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden"
      style={{
        perspective: '1000px'
      }}
    >
      {/* Background con efecto parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${scrollY * 0.5}px) scale3d(${1 + scrollY * 0.0001}, ${1 + scrollY * 0.0001}, 1) translate(${mousePosition.x * -10}px, ${mousePosition.y * -10}px)`,
          filter: `brightness(${0.3 - scrollY * 0.001}) saturate(${1 - scrollY * 0.001})`
        }}
      >
        {heroPhotos.map((photo, index) => (
          <SizedImg
            key={photo.src}
            src={photo.src}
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/30 via-transparent to-[#050505]/80" />

      </div>

      {/* Hero Content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          opacity: 1 - scrollY * 0.002
        }}
      >
        {/* Award Badge con efecto pulsante */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-gold/10 border border-gold/20 text-gold text-xs font-mono font-bold tracking-widest uppercase shadow-xl animate-pulse backdrop-blur-sm">
          <Sparkles className="w-4.5 h-4.5" />
          <span>{content.badge}</span>
        </div>

        {/* Título principal con efecto de entrada escalonado */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white font-display">
            <span className="inline-block" style={{
              animation: 'slideInLeft 0.8s ease-out forwards',
              opacity: 0,
              animationDelay: '0.2s'
            }}>
              {content.title}
            </span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 font-mono text-sm md:text-lg text-gold font-bold tracking-widest uppercase">
            <span style={{
              animation: 'fadeIn 0.8s ease-out forwards',
              opacity: 0,
              animationDelay: '0.4s'
            }}>
              {content.subtitle}
            </span>
            <span className="hidden sm:inline text-stone-700">•</span>
            <span className="text-stone-400 font-normal text-xs md:text-sm normal-case tracking-normal" style={{
              animation: 'fadeIn 0.8s ease-out forwards',
              opacity: 0,
              animationDelay: '0.6s'
            }}>
              {content.experience}
            </span>
        </div>

        {/* Trusted By Logos: en móvil la etiqueta va sola y los logos se envuelven */}
        <div
          className="flex flex-col items-center justify-center gap-3 pt-4 hover:opacity-60 transition-opacity sm:flex-row sm:gap-6"
          style={{
            animation: 'fadeInLogo 1s ease-out forwards',
            opacity: 0,
            animationDelay: '1.2s'
          }}
        >
          <span className="text-center text-[11px] font-mono tracking-widest text-stone-500 uppercase">{lang === 'es' ? 'Certificado por' : 'Certified by'}</span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-6">
            <SizedImg src="/images/cisco-logo.svg" alt="Cisco" className="h-5 w-auto max-w-[70px] object-contain brightness-0 invert sm:h-6" />
            <SizedImg src="/images/alura-logo.svg" alt="Alura Latam" className="h-5 w-auto max-w-[70px] object-contain" />
            <SizedImg src="/images/google-activate-logo.svg" alt="Google Actívate" className="h-5 w-auto max-w-[110px] object-contain brightness-0 invert" />
            <SizedImg src="/images/coursera-logo.svg" alt="Coursera" className="h-5 w-auto max-w-[90px] object-contain brightness-0 invert" />
          </div>
        </div>
      </div>

        {/* Servicios visibles desde el primer pantallazo */}
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          style={{
            animation: 'fadeIn 1s ease-out forwards',
            opacity: 0,
            animationDelay: '1.1s'
          }}
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mr-1">
            {lang === 'es' ? 'Servicios' : 'Services'}
          </span>
          {heroServices.map(service => (
            <a
              key={service.id}
              href={`/servicios/${service.id}`}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-sm bg-black/40 border border-white/10 backdrop-blur-sm hover:border-gold/40 transition-colors"
            >
              <span className="text-[10px] sm:text-[11px] text-stone-200">
                {lang === 'es' ? service.nameEs : service.nameEn}
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono font-bold text-gold">
                {service.currency === 'BOB' ? `Bs ${service.basePrice}` : `${service.currency} ${service.basePrice}`}
              </span>
            </a>
          ))}
        </div>

        {/* Slogan narrativo */}
        <p
          className="max-w-2xl mx-auto text-stone-300 text-sm sm:text-base md:text-lg leading-relaxed font-light font-sans"
          style={{
            animation: 'fadeIn 1s ease-out forwards',
            opacity: 0,
            animationDelay: '0.8s'
          }}
        >
          {content.slogan}
        </p>

        {/* Call To Action Buttons con hover effects mejorados */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm sm:max-w-none mx-auto pt-2"
          style={{
            animation: 'fadeIn 1s ease-out forwards',
            opacity: 0,
            animationDelay: '1s'
          }}
        >
          <button
            onClick={onPortfolioClick}
            className="group relative px-8 py-4 bg-gold text-black font-bold rounded-sm text-xs uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.5)] hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Play className="w-4 h-4 fill-current" />
              {content.ctaPortfolio}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine" />
          </button>

          {onWhatsAppClick && (
            <button
              onClick={onWhatsAppClick}
              className="flex items-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1FB855] text-black font-bold rounded-sm text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(37,211,102,0.6)]"
            >
              <MessageCircle className="w-4 h-4" />
              {content.ctaWhatsApp}
            </button>
          )}

          <button
            onClick={onCvClick}
            className="px-8 py-4 bg-white/[0.02] hover:bg-white/[0.08] text-white font-bold rounded-sm text-xs uppercase tracking-widest border border-white/5 hover:border-gold/50 transition-all duration-300 hover:scale-105"
          >
            {content.ctaCv}
          </button>
        </div>
      </div>

      {/* Scroll indicator animado */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{
          animation: 'fadeIn 1.5s ease-out forwards',
          opacity: 0,
          animationDelay: '1.5s'
        }}
      >
        <span className="text-[11px] font-mono tracking-widest text-stone-500 uppercase">
          {content.explore}
        </span>
        <div className="relative w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" />
        </div>
      </div>

      {/* Estilos globales para animaciones */}
      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLogo {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 0.4;
            transform: translateY(0);
          }
        }

        @keyframes shine {
          to {
            transform: translateX(100%);
          }
        }

        .animate-shine {
          animation: shine 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
