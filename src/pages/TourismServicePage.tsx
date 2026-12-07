/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect } from 'react';
import { MapPin, MessageCircle, Plane, Camera, Video, Drone, AlertTriangle, Languages } from 'lucide-react';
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

export default function TourismServicePage({ lang, onChangeLang }: Props) {
  const isEs = lang === 'es';
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\D/g, '');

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

    // hreflang recíproco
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

    return () => {
      // Limpieza opcional: no removemos meta globales para no afectar navegación
    };
  }, [isEs, url, canonicalEs, canonicalEn]);

  const waMessage = isEs
    ? 'Hola Freddy, visito Bolivia el ___ y me interesa el paquete ___.'
    : "Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ___ package.";
  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  const switchTo = (nextLang: 'es' | 'en') => {
    if (nextLang === lang) return;
    onChangeLang(nextLang);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12 animate-fadeIn">
      {/* Selector ES/EN */}
      <div className="flex justify-end">
        <div className="inline-flex rounded-sm border border-white/10 overflow-hidden">
          <button
            type="button"
            onClick={() => switchTo('es')}
            className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
              isEs ? 'bg-gold text-black' : 'bg-white/5 text-stone-300 hover:text-white'
            }`}
            aria-pressed={isEs}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => switchTo('en')}
            className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
              !isEs ? 'bg-gold text-black' : 'bg-white/5 text-stone-300 hover:text-white'
            }`}
            aria-pressed={!isEs}
          >
            EN
          </button>
        </div>
      </div>

      {/* Hero */}
      <header className="text-center space-y-4">
        <span className="text-gold font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
          {isEs ? 'Turistas y creadores de contenido' : 'Tourists and content creators'}
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight font-display">
          {isEs ? 'La Paz en fotos y video, sin perder tiempo' : 'La Paz in photos and video, without wasting time'}
        </h1>
        <p className="max-w-2xl mx-auto text-stone-300 leading-relaxed">
          {isEs
            ? 'Acompañamiento para viajeros y creadores que quieren contenido de calidad en La Paz: teleféricos, centro histórico y miradores.'
            : 'Guided sessions for travelers and creators who want quality content in La Paz: cable cars, historic downtown and viewpoints.'}
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-sm">
          <MapPin className="w-4 h-4" />
          {isEs ? 'Disponible para sesiones en La Paz. Escríbeme con tu fecha.' : 'Available for sessions in La Paz. Message me with your date.'}
        </div>
      </header>

      {/* Espacios para fotos (marcados) */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-white font-display">
          {isEs ? 'Ejemplos visuales (pendientes)' : 'Visual examples (pending)'}
        </h2>
        <p className="text-sm text-stone-400">
          {isEs
            ? 'Espacios reservados para fotos de referencia. Si tienes material, necesito: 1) foto horizontal de teleférico/ciudad (1200×800 webp), 2) foto vertical de paseo urbano (900×1200 webp), 3) una imagen representativa de contenido con dron (solo referencia, respeta permisos).'
            : 'Reserved spaces for reference photos. If you provide material, I need: 1) horizontal cable car/city photo (1200×800 webp), 2) vertical urban walk photo (900×1200 webp), 3) a representative image of drone content (reference only, respect permits).'}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            isEs ? 'Foto: Teleférico / ciudad (pendiente)' : 'Photo: Cable car / city (pending)',
            isEs ? 'Foto: Paseo urbano vertical (pendiente)' : 'Photo: Vertical urban walk (pending)',
            isEs ? 'Foto: Referencia aérea (pendiente, con permisos)' : 'Photo: Aerial reference (pending, with permits)',
          ].map((label, i) => (
            <div key={i} className="aspect-[4/3] md:aspect-[3/4] rounded-sm border border-dashed border-white/20 bg-white/[0.02] flex items-center justify-center text-center p-4">
              <span className="text-xs text-stone-500 font-mono">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Paquetes */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white font-display">
            {isEs ? 'Paquetes' : 'Packages'}
          </h2>
          <p className="text-sm text-stone-400">
            {isEs
              ? 'Precios “desde”. El costo final depende del itinerario, accesos y condiciones del día.'
              : '“From” prices. Final cost depends on itinerary, access and day conditions.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TOURISM_PACKAGES.map((pkg) => {
            const title = isEs ? pkg.titleEs : pkg.titleEn;
            const duration = isEs ? pkg.durationEs : pkg.durationEn;
            const includes = isEs ? pkg.includesEs : pkg.includesEn;
            const priceLabel = formatTourismPrice(pkg, lang);
            return (
              <article
                key={pkg.id}
                className={`rounded-sm border p-5 space-y-4 ${
                  pkg.featured ? 'border-gold/60 bg-gold/[0.06]' : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                {pkg.featured && (
                  <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-gold">
                    {isEs ? 'Principal' : 'Featured'}
                  </span>
                )}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-white font-display">{title}</h3>
                  <span className={`text-sm font-bold shrink-0 ${pkg.priceFrom == null ? 'text-stone-300' : 'text-gold'}`}>
                    {priceLabel}
                  </span>
                </div>
                <p className="text-xs text-stone-500 font-mono">{duration}</p>
                <ul className="space-y-2 text-sm text-stone-300">
                  {includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-gold mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`${waHref.replace(/%5F%5F%5F/g, '___')}`}
                  onClick={(e) => {
                    // Ajustar mensaje con el paquete seleccionado
                    e.preventDefault();
                    const msg = isEs
                      ? `Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.`
                      : `Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`;
                    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                  }}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {isEs ? 'Consultar por WhatsApp' : 'Ask on WhatsApp'}
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* Notas */}
      <section className="space-y-4 border-t border-white/10 pt-8">
        <h2 className="text-lg font-bold text-white font-display">
          {isEs ? 'Notas importantes' : 'Important notes'}
        </h2>
        <ul className="space-y-3 text-sm text-stone-300">
          <li className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            {isEs
              ? 'Transporte, entradas y alimentación no están incluidos.'
              : 'Transport, entrance fees and meals are not included.'}
          </li>
          <li className="flex items-start gap-2">
            <Drone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            {isEs
              ? 'Las tomas con dron están sujetas a autorización de la DGAC, ubicación y clima.'
              : 'Drone shots are subject to DGAC authorization, location and weather.'}
          </li>
        </ul>
        {!isEs && (
          <p className="flex items-start gap-2 text-sm text-stone-300 bg-white/[0.02] border border-white/10 rounded-sm p-4">
            <Languages className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            I speak Spanish. We can chat in English by WhatsApp using a translator.
          </p>
        )}
      </section>

      {/* CTA principal */}
      <section className="space-y-4 border-t border-white/10 pt-8">
        <h2 className="text-lg font-bold text-white font-display">
          {isEs ? 'Reserva tu fecha' : 'Book your date'}
        </h2>
        <p className="text-sm text-stone-400">
          {isEs
            ? 'Envíame un mensaje con la fecha de tu visita y el paquete que te interesa. Respondo lo antes posible.'
            : 'Send me a message with your visit date and the package you are interested in. I will reply as soon as possible.'}
        </p>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1FB855] text-black font-bold rounded-sm transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          {isEs ? 'Escribir por WhatsApp' : 'Message on WhatsApp'}
        </a>
        <div className="flex flex-wrap gap-4 text-xs text-stone-500 font-mono">
          <span className="inline-flex items-center gap-1"><Camera className="w-3 h-3" /> {isEs ? 'Foto y video' : 'Photo & video'}</span>
          <span className="inline-flex items-center gap-1"><Video className="w-3 h-3" /> {isEs ? 'Reels verticales' : 'Vertical reels'}</span>
          <span className="inline-flex items-center gap-1"><Plane className="w-3 h-3" /> {isEs ? 'La Paz, Bolivia' : 'La Paz, Bolivia'}</span>
        </div>
      </section>
    </div>
  );
}
