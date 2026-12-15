/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BlogPost, PortfolioItem, PageId } from '../types';
import { TranslationT } from '../types.translation';
import { ChevronRight, Calendar, Newspaper, MapPin, Camera as CameraIcon, MessageCircle, CheckCircle2, Cpu, HardDrive, Languages, ShieldCheck } from 'lucide-react';
import { SERVICES_PRICING, CONTACT_INFO, formatServicePrice } from '../config';
import { PortfolioEvents } from '../lib/analytics';
import CinematicHero from '../components/CinematicHero';
import BentoShowcase from '../components/sections/BentoShowcase';
import LocalAITrust from '../components/LocalAIDemo';

interface HomePageProps {
  lang: 'es' | 'en';
  t: TranslationT;
  blogPosts: BlogPost[];
  portfolioItems: PortfolioItem[];
  handleNavToTab: (pageId: PageId) => void;
  handleArticleClick: (post: BlogPost, page?: PageId) => void;
}

export default function HomePage({
  lang,
  t,
  blogPosts,
  handleNavToTab,
  handleArticleClick,
}: HomePageProps) {
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\D/g, '');

  const waLink = (message: string) =>
    `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

  const quoteMessage = (serviceName?: string) =>
    lang === 'es'
      ? serviceName
        ? `Hola Freddy, me interesa el servicio "${serviceName}". ¿Podemos coordinar?`
        : 'Hola Freddy, vi tu portafolio y quiero cotizar un proyecto audiovisual.'
      : serviceName
        ? `Hi Freddy, I'm interested in "${serviceName}". Can we talk?`
        : 'Hi Freddy, I saw your portfolio and I would like a quote for an audiovisual project.';

  // Escalera de precios: entrada, intermedio y premium
  const homePackageIds = ['reel-vertical', 'cobertura-evento', 'reportaje-impacto'];
  const homePackages = SERVICES_PRICING
    .filter((service) => homePackageIds.includes(service.id))
    .sort((a, b) => a.basePrice - b.basePrice);

  // Reveal animations, con salida inmediata si no hay observer o se prefiere menos movimiento.
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
    const showAll = () => revealElements.forEach((el) => el.classList.add('reveal-visible'));

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Ordenar por fecha descendente (más reciente primero) y filtrar borradores
  const sorted = blogPosts.filter(p => !p.draft).sort((a, b) => b.date.localeCompare(a.date));
  const personalPosts = sorted.filter(p => !p.source);
  const blogPreview = personalPosts.filter(p => p.categoryEs !== 'Guías y Trámites');

  return (
    <div className="space-y-16 md:space-y-24 animate-fadeIn">

      {/* 1. CINEMATIC HERO */}
      <section>
        <CinematicHero
          onPortfolioClick={() => handleNavToTab('portafolio')}
          onCvClick={() => handleNavToTab('cv')}
          onWhatsAppClick={() => {
            PortfolioEvents.whatsappClick();
            window.open(waLink(quoteMessage()), '_blank', 'noopener,noreferrer');
          }}
          lang={lang}
          t={t}
        />
      </section>

      {/* 2. BENTO GRID EXPERIENCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gsap-fade">
        <div className="bento-card p-8 md:p-12 flex flex-col justify-center reveal reveal-left">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest block">
                {lang === 'es' ? 'Presentación' : 'Introduction'}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display leading-tight">
                {lang === 'es' ? 'Fidelidad Visual e Impacto Humano' : 'Visual Fidelity & Human Connection'}
              </h2>
            </div>
            <p className="text-stone-400 text-sm md:text-base leading-relaxed font-light">
              {lang === 'es'
                ? 'Freddy Ticona Guzmán cuenta con más de una década y media recorriendo las laderas, valles, selvas y el Altiplano boliviano. Su lente no solo filma; documenta la riqueza social y las realidades políticas de Bolivia con la precisión técnica requerida por las principales televisoras nacionales.'
                : 'Freddy Ticona Guzmán has spent over a decade and a half traversing Bolivia\'s steep mountain slopes and high plains. His lens documents the rich social identity and complex political scenes of Bolivia with the technical rigor expected by major national networks.'}
            </p>
            <button
              onClick={() => handleNavToTab('sobre-mi')}
              className="inline-flex items-center gap-1 text-sm font-mono font-bold text-gold hover:text-gold-hover hover:translate-x-1 transition-all duration-300 cursor-pointer group"
            >
              <span>{lang === 'es' ? 'Saber más sobre su trayectoria' : 'Read more about his journey'}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. QUICK HIGHLIGHTS / STATS COUNTERS */}
      <section className="bg-white/[0.01] border-y border-white/5 py-12 gsap-fade">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <div className="text-3xl md:text-5xl font-black text-gold font-display tracking-tight gsap-counter">15+</div>
              <div className="text-xs md:text-sm font-mono font-bold text-stone-400 uppercase tracking-widest">{t.statYears}</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-5xl font-black text-gold font-display tracking-tight gsap-counter">5+</div>
              <div className="text-xs md:text-sm font-mono font-bold text-stone-400 uppercase tracking-widest">{t.statChannels}</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-5xl font-black text-gold font-display tracking-tight gsap-counter">4</div>
              <div className="text-xs md:text-sm font-mono font-bold text-stone-400 uppercase tracking-widest">{t.statDocs}</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-5xl font-black text-gold font-display tracking-tight gsap-counter">2017</div>
              <div className="text-xs md:text-sm font-mono font-bold text-stone-400 uppercase tracking-widest">{t.statAwards}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SHOWREEL Y PROYECTOS DESTACADOS (prueba visual antes de precios) */}
      <BentoShowcase lang={lang} onNavigate={handleNavToTab} />

      {/* 5. PRECIOS DESTACADOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 space-y-10 gsap-fade">
        <div className="text-center space-y-3">
          <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
            {lang === 'es' ? 'Precios claros' : 'Clear pricing'}
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight font-display">
            {lang === 'es' ? 'Paquetes para empezar hoy' : 'Packages you can book today'}
          </h2>
          <p className="text-stone-400 text-sm max-w-2xl mx-auto leading-relaxed">
            {lang === 'es'
              ? 'Precio cerrado por producto entregado: grabación, edición, corrección de color y entrega final incluidos. Sin sorpresas.'
              : 'Fixed price per delivered product: shooting, editing, color correction and final delivery included. No surprises.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {homePackages.map((service) => {
            const name = lang === 'es' ? service.nameEs : service.nameEn;
            const features = (lang === 'es' ? service.featuresEs : service.featuresEn).slice(0, 2);
            return (
              <div
                key={service.id}
                className="relative bg-[#020202] border border-white/10 hover:border-gold/40 rounded-lg p-7 flex flex-col gap-5 transition-colors duration-300"
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">{name}</h3>
                  <p className="text-xs text-stone-500 font-mono">{service.duration}</p>
                </div>
                <div className="space-y-0.5">
                  <div className="text-3xl font-black text-gold font-display">
                    {formatServicePrice(service.basePrice, service.currency, lang).primary}
                  </div>
                  {formatServicePrice(service.basePrice, service.currency, lang).secondary && (
                    <p className="text-xs font-mono text-stone-400">
                      {formatServicePrice(service.basePrice, service.currency, lang).secondary}
                    </p>
                  )}
                </div>
                <ul className="space-y-2 flex-1">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-stone-300">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(quoteMessage(name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => PortfolioEvents.whatsappClick()}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#25D366] hover:bg-[#1FB855] text-black text-xs font-mono font-bold uppercase tracking-widest rounded-sm transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4" />
                  {lang === 'es' ? 'Reservar por WhatsApp' : 'Book on WhatsApp'}
                </a>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={() => handleNavToTab('servicios')}
            className="inline-flex items-center gap-1 text-xs font-mono font-bold text-gold hover:text-gold-hover hover:translate-x-1 transition-all duration-300 cursor-pointer"
          >
            {lang === 'es' ? 'Ver todos los servicios y precios' : 'See all services and prices'}
            <ChevronRight className="w-4 h-4" />
          </button>
          <div>
            <button
              onClick={() => {
                window.history.pushState({}, '', '/servicios/turismo');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-stone-300 hover:text-gold transition-colors cursor-pointer"
            >
              {lang === 'es' ? 'Turistas y creadores de contenido' : 'Tourists and content creators'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. WORKFLOW LAB IA — Ventaja tecnológica aplicada a producción audiovisual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 gsap-fade" aria-labelledby="workflow-lab-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-gold font-mono text-xs font-bold uppercase tracking-widest">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              {lang === 'es' ? 'Workflow Lab IA · Ventaja Operativa' : 'AI Workflow Lab · Production Edge'}
            </span>
            <h2 id="workflow-lab-heading" className="text-2xl md:text-4xl font-extrabold text-white tracking-tight font-display">
              {lang === 'es'
                ? 'Tecnología propia para rodajes más rápidos y privados'
                : 'Custom media tech for faster, private productions'}
            </h2>
            <p className="text-sm text-stone-400 leading-relaxed font-light">
              {lang === 'es'
                ? 'Además de cámara y realización documental, desarrollo mis propias herramientas de software e IA local para resolver cuellos de botella reales en campo y postproducción.'
                : 'Beyond camera and documentary directing, I build custom software and local-AI tools to remove real bottlenecks in field backup, transcription, and post-production.'}
            </p>
          </div>
          <a
            href="/portafolio#web-ia"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              window.history.pushState({}, '', '/portafolio#web-ia');
              window.dispatchEvent(new PopStateEvent('popstate'));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover shrink-0"
          >
            <span>{lang === 'es' ? 'Ver división Web & IA' : 'View Web & AI division'}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/[0.02] border border-white/10 hover:border-gold/30 rounded-sm p-6 space-y-3 transition-colors">
            <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center text-gold">
              <HardDrive className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-white font-display">
              {lang === 'es' ? 'Catalogación Offline-First en Campo' : 'Offline-First Field Cataloging'}
            </h3>
            <p className="text-xs md:text-sm text-stone-400 leading-relaxed">
              {lang === 'es'
                ? 'Consola propia para ingesta, respaldo verificado y búsqueda instantánea de tomas en el Altiplano o la selva sin depender de internet.'
                : 'Custom console for verified ingest, backup tracking, and instant clip lookup in remote Andes or Amazon shoots with zero internet.'}
            </p>
          </div>

          <div className="bg-white/[0.02] border border-white/10 hover:border-gold/30 rounded-sm p-6 space-y-3 transition-colors">
            <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center text-gold">
              <Languages className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-white font-display">
              {lang === 'es' ? 'Subtitulado y Traducción 80% Más Rápida' : '80% Faster Subtitling & Translation'}
            </h3>
            <p className="text-xs md:text-sm text-stone-400 leading-relaxed">
              {lang === 'es'
                ? 'Pipeline SmartSub open-source para transcribir entrevistas y entregar subtítulos SRT sincronizados listos para Premiere y DaVinci Resolve.'
                : 'Open-source SmartSub pipeline to transcribe interviews and export synced SRT subtitles ready for Premiere and DaVinci Resolve.'}
            </p>
          </div>

          <div className="bg-white/[0.02] border border-gold/25 rounded-sm p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center text-gold">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-white font-display">
                {lang === 'es' ? 'IA 100% Local y Privada (Whisper + OCR)' : '100% Local Private AI (Whisper + OCR)'}
              </h3>
              <p className="text-xs md:text-sm text-stone-400 leading-relaxed">
                {lang === 'es'
                  ? 'Entrevistas confidenciales y documentos periodísticos se procesan en local, sin subir material sensible a servidores de terceros.'
                  : 'Confidential interviews and journalistic records are processed locally—never uploaded to third-party cloud servers.'}
              </p>
            </div>
            <div className="pt-1">
              <LocalAITrust lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRESS AGENCY / CORRESPONSAL */}
      <section className="relative overflow-hidden gsap-fade">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="bg-gradient-to-br from-gold/[0.04] via-[#020202] to-gold/[0.02] border border-gold/20 rounded-xl p-8 md:p-12 relative overflow-hidden animate-fade-in-up">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/20 rounded-sm text-gold text-[11px] font-mono font-bold uppercase tracking-widest">
                  <Newspaper className="w-3.5 h-3.5" />
                  {lang === 'es' ? 'Corresponsal de Prensa Independiente' : 'Independent Press Correspondent'}
                </div>
                <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight font-display leading-tight">
                  {lang === 'es'
                    ? 'Cobertura periodística freelance para medios y agencias internacionales'
                    : 'Freelance press coverage for international media and agencies'}
                </h2>
                <p className="text-stone-400 text-sm leading-relaxed max-w-lg">
                  {lang === 'es'
                    ? 'Disponible como corresponsal en La Paz para asignaciones de prensa escrita, fotográfica y televisiva. Experiencia en coberturas políticas, sociales, culturales y de conflictos. Crónica inmediata y desplazamiento a todo el territorio boliviano.'
                    : 'Available as a La Paz correspondent for print, photo, and TV press assignments. Experience in political, social, cultural, and conflict coverage. Immediate reporting and travel throughout Bolivia.'}
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-xs text-stone-400">
                    <CameraIcon className="w-4 h-4 text-gold" />
                    <span>{lang === 'es' ? 'Foto y video para agencias' : 'Photo & video for agencies'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-stone-400">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>{lang === 'es' ? 'Cobertura en todo Bolivia' : 'Coverage throughout Bolivia'}</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleNavToTab('fixer-bolivia')}
                    className="px-6 py-3 bg-gold hover:bg-gold-hover text-black text-xs font-mono font-bold tracking-widest uppercase rounded-sm transition-all duration-300 cursor-pointer"
                  >
                    {lang === 'es' ? 'Ver servicios Fixer Bolivia (USD)' : 'View Bolivia Fixer Services (USD)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavToTab('contacto')}
                    className="px-6 py-3 border border-white/10 hover:border-gold/50 bg-white/[0.02] hover:bg-gold/10 text-stone-300 hover:text-white text-xs font-mono font-bold tracking-widest uppercase rounded-sm transition-all duration-300 cursor-pointer"
                  >
                    {lang === 'es' ? 'Solicitar Cotización' : 'Request Quote'}
                  </button>
                </div>
              </div>
              <div className="hidden lg:flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border border-gold/20 bg-gold/[0.03] flex items-center justify-center">
                  <Newspaper className="w-24 h-24 text-gold/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BLOG PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 gsap-fade">
        <div className="text-center space-y-3 animate-fade-in-up">
          <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
            {lang === 'es' ? 'Apuntes de Rodaje' : 'Filming Diaries'}
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight font-display">
            {lang === 'es' ? 'Lo que aprendo grabando' : 'What I learn while shooting'}
          </h2>
          <p className="max-w-2xl mx-auto text-sm text-stone-400 leading-relaxed font-light">
            {lang === 'es'
              ? 'Técnica, equipo, edición y decisiones de rodaje explicadas con casos reales de producción en Bolivia.'
              : 'Technique, gear, editing and on-set decisions explained through real production cases in Bolivia.'}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPreview.slice(0, 4).map((post) => (
            <a
              key={post.id}
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                handleArticleClick(post);
              }}
              className="group block cursor-pointer bg-white/[0.02] border border-white/5 rounded-sm overflow-hidden hover:border-gold/30 transition-all duration-300 tilt-card"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0a0a0a] relative">
                <img
                  src={post.imageUrl}
                  alt={lang === 'es' ? post.titleEs : post.titleEn}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono text-stone-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                  <span>{lang === 'es' ? post.categoryEs : post.categoryEn}</span>
                </div>
                <h3 className="text-base md:text-lg font-bold text-white leading-snug line-clamp-2 group-hover:text-gold transition-colors font-display">
                  {lang === 'es' ? post.titleEs : post.titleEn}
                </h3>
              </div>
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => handleNavToTab('blog')}
            id="view-all-blog-posts-button"
            className="px-6 py-3.5 border border-white/10 hover:border-gold bg-white/[0.02] hover:bg-gold text-stone-300 hover:text-black rounded-sm text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"
          >
            {lang === 'es' ? 'Ver todos los artículos' : 'View all articles'}
          </button>
          <button
            type="button"
            onClick={() => handleNavToTab('guias')}
            className="px-5 py-3.5 text-stone-400 hover:text-gold rounded-sm text-xs font-mono font-bold tracking-widest uppercase transition-colors cursor-pointer"
          >
            {lang === 'es' ? 'Guías de Trámites Bolivia →' : 'Bolivia Procedures Guides →'}
          </button>
        </div>
      </section>

      <div className="pb-16" />
    </div>
  );
}
