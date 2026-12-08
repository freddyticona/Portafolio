/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { MapPin, MessageCircle, Plane, Camera, Video, Drone, AlertTriangle, Languages, X } from 'lucide-react';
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

export default function TourismServicePage({ lang, onChangeLang }: Props) {
  const isEs = lang === 'es';
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\\D/g, '');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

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

  // Galería: 6 fotos, 3 columnas desktop / 2 móvil, sin repetir lugar
  const galleryItems: GalleryItem[] = [
    {
      src: '/images/tourism/gal-lapaz-1.webp',
      srcSet: '/images/tourism/gal-lapaz-1-800w.webp 800w, /images/tourism/gal-lapaz-1-1200w.webp 1200w',
      altEs: 'Vista panorámica de La Paz, Bolivia',
      altEn: 'Panoramic view of La Paz, Bolivia',
      placeEs: 'La Paz',
      placeEn: 'La Paz',
    },
    {
      src: '/images/tourism/gal-vl-2.webp',
      srcSet: '/images/tourism/gal-vl-2-800w.webp 800w, /images/tourism/gal-vl-2-1200w.webp 1200w',
      altEs: 'Formaciones del Valle de la Luna, La Paz',
      altEn: 'Rock formations at Valley of the Moon, La Paz',
      placeEs: 'Valle de la Luna',
      placeEn: 'Valley of the Moon',
    },
    {
      src: '/images/tourism/galeria-gran-poder.webp',
      srcSet: '/images/tourism/galeria-gran-poder-900w.webp 900w, /images/tourism/galeria-gran-poder-1200w.webp 1200w',
      altEs: 'Escena urbana en torno a Gran Poder, La Paz',
      altEn: 'Urban scene around Gran Poder, La Paz',
      placeEs: 'Gran Poder',
      placeEn: 'Gran Poder',
    },
    {
      src: '/images/tourism/gal-coroico-1.webp',
      srcSet: '/images/tourism/gal-coroico-1-600w.webp 600w, /images/tourism/gal-coroico-1-900w.webp 900w, /images/tourism/gal-coroico-1-1200w.webp 1200w',
      altEs: 'Paisaje en Coroico, Bolivia',
      altEn: 'Landscape in Coroico, Bolivia',
      placeEs: 'Coroico',
      placeEn: 'Coroico',
    },
    {
      src: '/images/tourism/gal-sucre-2.webp',
      srcSet: '/images/tourism/gal-sucre-2-800w.webp 800w, /images/tourism/gal-sucre-2-1200w.webp 1200w',
      altEs: 'Arquitectura y calles de Sucre, Bolivia',
      altEn: 'Architecture and streets of Sucre, Bolivia',
      placeEs: 'Sucre',
      placeEn: 'Sucre',
    },
    {
      src: '/images/tourism/gal-santacruz-2.webp',
      srcSet: '/images/tourism/gal-santacruz-2-800w.webp 800w, /images/tourism/gal-santacruz-2-1200w.webp 1200w',
      altEs: 'Vista en Santa Cruz de la Sierra, Bolivia',
      altEn: 'View in Santa Cruz de la Sierra, Bolivia',
      placeEs: 'Santa Cruz',
      placeEn: 'Santa Cruz',
    },
  ];

  return (
    <div className="animate-fadeIn">
      {/* PORTADA: 75vh max 700px, degradado solo detrás del texto, texto abajo izquierda */}
      <header className="relative w-full">
        <div className="relative w-full h-[75vh] max-h-[700px] min-h-[420px] overflow-hidden">
          <img
            src="/images/tourism/hero-illimani-panoramica.webp"
            srcSet="/images/tourism/hero-illimani-panoramica-1200w.webp 1200w, /images/tourism/hero-illimani-panoramica-1920w.webp 1920w"
            sizes="100vw"
            alt={isEs ? 'Vista panorámica del Illimani desde La Paz, Bolivia, sin personas en primer plano' : 'Panoramic view of Illimani from La Paz, Bolivia, with no people in the foreground'}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center 35%' }}
            loading="eager"
            decoding="async"
          />
          {/* Degradado solo detrás del texto (abajo) */}
          <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/85 via-black/50 to-transparent pointer-events-none" aria-hidden="true" />
          {/* Selector ES/EN sobre esquina superior derecha */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
            <div className="inline-flex rounded-sm border border-white/20 overflow-hidden backdrop-blur-sm bg-black/30">
              <button
                type="button"
                onClick={() => switchTo('es')}
                className={`px-3 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                  isEs ? 'bg-gold text-black' : 'text-stone-200 hover:text-white'
                }`}
                aria-pressed={isEs}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => switchTo('en')}
                className={`px-3 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                  !isEs ? 'bg-gold text-black' : 'text-stone-200 hover:text-white'
                }`}
                aria-pressed={!isEs}
              >
                EN
              </button>
            </div>
          </div>
          {/* Texto abajo a la izquierda */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 md:pb-16">
            <div className="max-w-[1100px] mx-auto">
              <div className="max-w-2xl space-y-4 text-left">
                <span className="text-gold font-mono text-[11px] md:text-xs font-bold uppercase tracking-[0.2em]">
                  {isEs ? 'Turistas y creadores de contenido' : 'Tourists and content creators'}
                </span>
                <h1 className="text-[34px] leading-tight sm:text-[44px] md:text-[56px] md:leading-[1.1] font-extrabold text-white tracking-tight font-display">
                  {isEs ? 'La Paz en fotos y video, sin perder tiempo' : 'La Paz in photos and video, without wasting time'}
                </h1>
                <p className="text-[18px] text-stone-100 leading-relaxed">
                  {isEs
                    ? 'Acompañamiento para viajeros y creadores que quieren contenido de calidad en La Paz: teleféricos, centro histórico y miradores.'
                    : 'Guided sessions for travelers and creators who want quality content in La Paz: cable cars, historic downtown and viewpoints.'}
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/50 border border-gold/40 rounded-full text-gold text-sm md:text-base">
                  <MapPin className="w-4 h-4 shrink-0" />
                  {isEs ? 'Disponible para sesiones en La Paz. Escríbeme con tu fecha.' : 'Available for sessions in La Paz. Message me with your date.'}
                </div>
                <div className="pt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-[#25D366] hover:bg-[#1FB855] text-black font-bold rounded-sm transition-colors text-base md:text-lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {isEs ? 'Escribir por WhatsApp' : 'Message on WhatsApp'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24 py-12 md:py-20">
        {/* PAQUETES */}
        <section className="space-y-10">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">
              {isEs ? 'Paquetes' : 'Packages'}
            </h2>
            <p className="text-base md:text-lg text-stone-200 max-w-3xl">
              {isEs
                ? 'Precios "desde". El costo final depende del itinerario, accesos y condiciones del día.'
                : '"From" prices. Final cost depends on itinerary, access and day conditions.'}
            </p>
          </div>

          {/* Foto Paseo La Paz destacado */}
          {TOURISM_PACKAGES.filter(p => p.id === 'foto-paseo-la-paz').map(pkg => {
            const title = isEs ? pkg.titleEs : pkg.titleEn;
            const duration = isEs ? pkg.durationEs : pkg.durationEn;
            const includes = isEs ? pkg.includesEs : pkg.includesEn;
            const priceLabel = formatTourismPrice(pkg, lang);
            return (
              <article key={pkg.id} className="rounded-sm border border-gold/60 bg-gold/[0.06] overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative min-h-[280px] md:min-h-[360px] bg-black/40">
                    <img
                      src="/images/tourism/paseo-calle-jaen.webp"
                      srcSet="/images/tourism/paseo-calle-jaen-600w.webp 600w, /images/tourism/paseo-calle-jaen-900w.webp 900w, /images/tourism/paseo-calle-jaen-1200w.webp 1200w"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      alt={isEs ? 'Calle Jaén en La Paz, ejemplo para el paseo fotográfico' : 'Calle Jaén in La Paz, example for the photo walk'}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-6 md:p-10 space-y-5 flex flex-col justify-center">
                    <span className="inline-block w-fit text-[11px] font-mono font-bold uppercase tracking-widest text-gold">
                      {isEs ? 'Principal' : 'Featured'}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white font-display">{title}</h3>
                    <p className="text-base text-gold font-bold">{priceLabel}</p>
                    <p className="text-base text-stone-300 font-mono">{duration}</p>
                    <ul className="space-y-2 text-base text-stone-100">
                      {includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-gold mt-0.5">-</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waHref}
                      onClick={(e) => {
                        e.preventDefault();
                        const msg = isEs
                          ? `Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.`
                          : `Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`;
                        window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors w-fit"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {isEs ? 'Consultar por WhatsApp' : 'Ask on WhatsApp'}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Reel e Influencer sin dron 4:5 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOURISM_PACKAGES.filter(p => p.id === 'reel-viajero' || p.id === 'creator-day-sin-dron').map(pkg => {
              const title = isEs ? pkg.titleEs : pkg.titleEn;
              const duration = isEs ? pkg.durationEs : pkg.durationEn;
              const includes = isEs ? pkg.includesEs : pkg.includesEn;
              const priceLabel = formatTourismPrice(pkg, lang);
              const img = pkg.id === 'reel-viajero'
                ? { src: '/images/tourism/reel-gran-poder.webp', srcSet: '/images/tourism/reel-gran-poder-480w.webp 480w, /images/tourism/reel-gran-poder-720w.webp 720w, /images/tourism/reel-gran-poder-1080w.webp 1080w', alt: isEs ? 'Escena urbana en La Paz para reel de viajero' : 'Urban scene in La Paz for traveler reel' }
                : { src: '/images/tourism/valle-luna-copos.webp', srcSet: '/images/tourism/valle-luna-copos-600w.webp 600w, /images/tourism/valle-luna-copos-900w.webp 900w, /images/tourism/valle-luna-copos-1200w.webp 1200w', alt: isEs ? 'Valle de la Luna, ejemplo para contenido de creador' : 'Valley of the Moon, example for creator content' };
              return (
                <article key={pkg.id} className="rounded-sm border border-white/10 bg-white/[0.02] overflow-hidden flex flex-col">
                  <div className="aspect-[4/5] bg-black/40 overflow-hidden">
                    <img
                      src={img.src}
                      srcSet={img.srcSet}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      alt={img.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-6 space-y-4 flex-1 flex flex-col">
                    <h3 className="text-xl md:text-2xl font-bold text-white font-display">{title}</h3>
                    <p className="text-base text-gold font-bold">{priceLabel}</p>
                    <p className="text-base text-stone-300 font-mono">{duration}</p>
                    <ul className="space-y-2 text-base text-stone-100 flex-1">
                      {includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-gold mt-0.5">-</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waHref}
                      onClick={(e) => {
                        e.preventDefault();
                        const msg = isEs
                          ? `Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.`
                          : `Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`;
                        window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors w-fit mt-auto pt-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {isEs ? 'Consultar por WhatsApp' : 'Ask on WhatsApp'}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Dron y Expedición compactas sin foto, misma altura */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOURISM_PACKAGES.filter(p => p.id === 'creator-day-con-dron' || p.id === 'expedicion-titicaca-uyuni').map(pkg => {
              const title = isEs ? pkg.titleEs : pkg.titleEn;
              const duration = isEs ? pkg.durationEs : pkg.durationEn;
              const includes = isEs ? pkg.includesEs : pkg.includesEn;
              const priceLabel = formatTourismPrice(pkg, lang);
              return (
                <article key={pkg.id} className="rounded-sm border border-white/10 bg-white/[0.02] p-6 md:p-8 flex flex-col min-h-[280px]">
                  <h3 className="text-xl md:text-2xl font-bold text-white font-display">{title}</h3>
                  <p className="text-base text-gold font-bold mt-3">{priceLabel}</p>
                  <p className="text-base text-stone-300 font-mono mt-1">{duration}</p>
                  <ul className="space-y-2 text-base text-stone-100 mt-4 flex-1">
                    {includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-gold mt-0.5">-</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waHref}
                    onClick={(e) => {
                      e.preventDefault();
                      const msg = isEs
                        ? `Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.`
                        : `Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`;
                      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                    }}
                    className="inline-flex items-center gap-2 text-sm font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors w-fit mt-6"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {isEs ? 'Consultar por WhatsApp' : 'Ask on WhatsApp'}
                  </a>
                </article>
              );
            })}
          </div>

          <div className="pt-4 text-center md:text-left">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1FB855] text-black font-bold rounded-sm transition-colors text-base"
            >
              <MessageCircle className="w-5 h-5" />
              {isEs ? 'Escribir por WhatsApp' : 'Message on WhatsApp'}
            </a>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section className="space-y-6 border-t border-white/10 pt-12 md:pt-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-display">
            {isEs ? 'Sobre mí' : 'About me'}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <figure className="rounded-sm overflow-hidden border border-white/10 bg-black/40 order-1">
              <img
                src="/images/tourism/about-illimani-sentado.webp"
                srcSet="/images/tourism/about-illimani-sentado-600w.webp 600w, /images/tourism/about-illimani-sentado-900w.webp 900w, /images/tourism/about-illimani-sentado-1200w.webp 1200w"
                sizes="(max-width: 768px) 100vw, 50vw"
                alt={isEs ? 'Freddy Ticona sentado con el Illimani de fondo en La Paz' : 'Freddy Ticona seated with Illimani in the background, La Paz'}
                className="w-full h-auto object-contain bg-black"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="space-y-4 text-base md:text-lg text-stone-200 leading-relaxed order-2">
              <p>
                {isEs
                  ? 'Soy Freddy Ticona, realizador audiovisual en La Paz. Acompaño a viajeros y creadores de contenido para conseguir fotos y videos listos para redes, con rutas claras por la ciudad y tiempos bien usados.'
                  : 'I am Freddy Ticona, an audiovisual creator based in La Paz. I help travelers and content creators get social-ready photos and videos with clear routes around the city and time well spent.'}
              </p>
            </div>
          </div>
        </section>

        {/* GALERÍA: 6 fotos, 3 columnas desktop / 2 móvil, 4:5, sin repetir lugar */}
        <section className="space-y-6 border-t border-white/10 pt-12 md:pt-16">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">
              {isEs ? 'Lugares' : 'Places'}
            </h2>
            <p className="text-base md:text-lg text-stone-200">
              {isEs
                ? 'Los paquetes son en La Paz; otros destinos se coordinan y cotizan aparte.'
                : 'Packages are in La Paz; other destinations are arranged and quoted separately.'}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {galleryItems.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative rounded-sm overflow-hidden border border-white/10 bg-black/40 focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label={isEs ? `Ver ${item.placeEs}` : `View ${item.placeEn}`}
              >
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes="(max-width: 640px) 50vw, 33vw"
                  alt={isEs ? item.altEs : item.altEn}
                  className="w-full aspect-[4/5] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2 text-left">
                  <span className="text-base font-medium text-white">{isEs ? item.placeEs : item.placeEn}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Notas */}
        <section className="space-y-4 border-t border-white/10 pt-12 md:pt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
            {isEs ? 'Notas importantes' : 'Important notes'}
          </h2>
          <ul className="space-y-4 text-base md:text-lg text-stone-200">
            <li className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <span>{isEs ? 'Transporte, entradas y alimentación no están incluidos.' : 'Transport, entrance fees and meals are not included.'}</span>
            </li>
            <li className="flex items-start gap-3">
              <Drone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <span>{isEs ? 'Las tomas con dron están sujetas a autorización de la DGAC, ubicación y clima.' : 'Drone shots are subject to DGAC authorization, location and weather.'}</span>
            </li>
          </ul>
          {!isEs && (
            <p className="flex items-start gap-3 text-base md:text-lg text-stone-200 bg-white/[0.02] border border-white/10 rounded-sm p-4 md:p-5">
              <Languages className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              I speak Spanish. We can chat in English by WhatsApp using a translator.
            </p>
          )}
        </section>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white hover:text-gold transition-colors"
            onClick={() => setLightbox(null)}
            aria-label={isEs ? 'Cerrar' : 'Close'}
          >
            <X className="w-8 h-8" />
          </button>
          <figure className="max-w-5xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.src}
              srcSet={lightbox.srcSet}
              sizes="100vw"
              alt={isEs ? lightbox.altEs : lightbox.altEn}
              className="w-full max-h-[85vh] object-contain mx-auto"
            />
            <figcaption className="text-center text-stone-200 mt-3 text-base">{isEs ? lightbox.placeEs : lightbox.placeEn}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
