/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState, useEffect } from 'react';
import { ArrowUpRight, Clapperboard, Code2, Cpu, ExternalLink, Film, Sparkles } from 'lucide-react';
import { TranslationT } from '../types.translation';
import type { QuoteRequestContext } from '../types';
import { portfolioItems, caseStudies } from '../translations';
import { WEB_AI_PROJECTS } from '../data/webAiProjects';
import PortfolioFilters, { FilterState } from '../components/PortfolioFilters';
import SizedImg from '../components/SizedImg';
import { scrollToTop } from '../lib/scroll';

const PortfolioGrid = lazy(() => import('../components/PortfolioGrid'));
const CaseStudyDetail = lazy(() => import('../components/CaseStudyDetail'));



function LoadingFallback() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="skeleton w-full h-32 rounded" aria-busy="true" aria-label="Cargando..." />
    </div>
  );
}

interface PortfolioPageProps {
  lang: 'es' | 'en';
  t: TranslationT;
  activeCaseStudyId: string | null;
  setActiveCaseStudyId: (id: string | null) => void;
  portfolioFilters: FilterState;
  setPortfolioFilters: (f: FilterState) => void;
  onContact?: (context?: QuoteRequestContext) => void;
}

export default function PortfolioPage({
  lang,
  t,
  activeCaseStudyId,
  setActiveCaseStudyId,
  portfolioFilters,
  setPortfolioFilters,
  onContact,
}: PortfolioPageProps) {
  const activeCaseStudy = activeCaseStudyId ? caseStudies[activeCaseStudyId] : null;
  const openCaseStudy = (id: string) => {
    setActiveCaseStudyId(id);
    window.history.pushState(null, '', `/portafolio/${id}`);
    scrollToTop();
  };
  const closeCaseStudy = () => {
    setActiveCaseStudyId(null);
    window.history.pushState(null, '', '/portafolio');
    scrollToTop();
  };
  const [division, setDivision] = useState<'audiovisual' | 'web-ia'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#web-ia' ? 'web-ia' : 'audiovisual'
  );

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#web-ia') setDivision('web-ia');
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const navigateSpa = (path: string) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    scrollToTop();
  };


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10 md:space-y-12 animate-fadeIn">

      {activeCaseStudy ? (
        <Suspense fallback={<LoadingFallback />}>
          <CaseStudyDetail
            caseStudy={activeCaseStudy}
            lang={lang}
            t={t}
            onBack={closeCaseStudy}
            onContact={onContact}
          />
        </Suspense>
      ) : (
        <>
          {/* Cabecera Editorial de Agencia (estilo Onovo / Ashley) */}
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-10">
            <div className="lg:col-span-7 space-y-3 text-left">
              <span className="text-gold font-mono text-xs font-bold uppercase tracking-[0.2em] block">
                {lang === 'es' ? 'Archivo Seleccionado · Estudio Audiovisual' : 'Selected Archive · Audiovisual Studio'}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-[1.1]">
                {t.portfolioTitle}
              </h1>
              <p className="max-w-2xl text-sm md:text-base text-stone-400 leading-relaxed font-light">
                {t.portfolioSubtitle}
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-3 gap-3 text-left">
              <div className="bg-white/[0.02] border border-white/10 rounded-sm p-4">
                <div className="text-2xl font-extrabold text-gold font-display">15+</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 mt-1">
                  {lang === 'es' ? 'Años en TV' : 'Years in TV'}
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/10 rounded-sm p-4">
                <div className="text-2xl font-extrabold text-white font-display">{Object.keys(caseStudies).length}</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 mt-1">
                  {lang === 'es' ? 'Casos a fondo' : 'Case studies'}
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/10 rounded-sm p-4">
                <div className="text-2xl font-extrabold text-white font-display">{WEB_AI_PROJECTS.length}</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 mt-1">
                  {lang === 'es' ? 'Sistemas Web/IA' : 'Web/AI builds'}
                </div>
              </div>
            </div>
          </header>

          {/* Selector de División: Audiovisual vs Desarrollo Web & IA */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5" role="tablist" aria-label={lang === 'es' ? 'Divisiones del portafolio' : 'Portfolio divisions'}>
            <div className="inline-flex flex-wrap gap-2">
              <button
                type="button"
                role="tab"
                aria-selected={division === 'audiovisual'}
                onClick={() => {
                  setDivision('audiovisual');
                  if (window.location.hash === '#web-ia') {
                    window.history.replaceState(null, '', '/portafolio');
                  }
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-sm text-xs font-mono font-bold uppercase tracking-widest border transition-all cursor-pointer ${
                  division === 'audiovisual'
                    ? 'bg-gold text-black border-gold'
                    : 'bg-white/[0.02] text-stone-300 border-white/10 hover:border-gold/40 hover:text-gold'
                }`}
              >
                <Film className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'es' ? 'Producción Audiovisual' : 'Audiovisual Production'}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={division === 'web-ia'}
                onClick={() => {
                  setDivision('web-ia');
                  window.history.replaceState(null, '', '/portafolio#web-ia');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-sm text-xs font-mono font-bold uppercase tracking-widest border transition-all cursor-pointer ${
                  division === 'web-ia'
                    ? 'bg-gold text-black border-gold'
                    : 'bg-white/[0.02] text-stone-300 border-white/10 hover:border-gold/40 hover:text-gold'
                }`}
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'es' ? 'Desarrollo Web & Flujos IA' : 'Web Dev & AI Workflows'}</span>
              </button>
            </div>
            <p className="text-xs font-mono text-stone-400">
              {division === 'audiovisual'
                ? (lang === 'es' ? 'Documentales, coberturas TV y casos de estudio' : 'Documentaries, TV coverage & case studies')
                : (lang === 'es' ? 'Aplicaciones React/SEO y herramientas IA aplicadas a medios' : 'React/SEO apps & AI tools built for media workflows')}
            </p>
          </div>

          {division === 'web-ia' ? (
            <section id="web-ia" className="space-y-10 animate-fadeIn text-left" aria-labelledby="web-ia-portfolio-heading">
              <div className="space-y-2 max-w-3xl">
                <span className="text-gold font-mono text-xs font-bold uppercase tracking-[0.2em]">
                  {lang === 'es' ? 'Casos Reales · Ingeniería aplicada a medios' : 'Real Builds · Media-Focused Engineering'}
                </span>
                <h2 id="web-ia-portfolio-heading" className="text-2xl md:text-3xl font-bold text-white font-display">
                  {lang === 'es' ? 'Desarrollo Web Moderno y Herramientas con IA' : 'Modern Web Development & AI Tools'}
                </h2>
                <p className="text-sm text-stone-400 leading-relaxed font-light">
                  {lang === 'es'
                    ? 'Proyectos propios construidos para resolver cuellos de botella reales en periodismo, producción de video y presencia digital: velocidad extrema, SEO técnico, privacidad local y ahorro real de horas de edición.'
                    : 'Real-world systems built to solve bottlenecks in journalism, video production, and digital publishing: fast Core Web Vitals, technical SEO, local privacy, and hours saved in post-production.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {WEB_AI_PROJECTS.map((project) => (
                  <article
                    key={project.id}
                    className="bg-white/[0.02] border border-white/10 hover:border-gold/40 rounded-sm p-6 md:p-7 flex flex-col justify-between space-y-6 transition-all duration-300"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gold/10 border border-gold/25 rounded-sm text-[10px] font-mono font-bold uppercase tracking-widest text-gold">
                          <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                          {lang === 'es' ? project.badgeEs : project.badgeEn}
                        </span>
                        <span className="text-xs font-mono font-bold text-stone-500">{project.num}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white font-display leading-snug">
                        {lang === 'es' ? project.titleEs : project.titleEn}
                      </h3>

                      <div className="space-y-3 text-xs md:text-sm leading-relaxed">
                        <p className="text-stone-400">
                          <strong className="text-stone-200 font-semibold">{lang === 'es' ? 'Problema: ' : 'Problem: '}</strong>
                          {lang === 'es' ? project.problemEs : project.problemEn}
                        </p>
                        <p className="text-stone-300">
                          <strong className="text-white font-semibold">{lang === 'es' ? 'Solución: ' : 'Solution: '}</strong>
                          {lang === 'es' ? project.solutionEs : project.solutionEn}
                        </p>
                        <p className="bg-gold/5 border-l-2 border-gold px-3.5 py-2.5 text-stone-200 rounded-r-sm">
                          <strong className="text-gold font-mono text-[11px] uppercase tracking-wider block mb-0.5">
                            {lang === 'es' ? 'Impacto práctico' : 'Practical impact'}
                          </strong>
                          {lang === 'es' ? project.impactEs : project.impactEn}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-white/[0.03] border border-white/10 rounded-sm text-[10px] font-mono text-stone-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={project.articlePath}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          e.preventDefault();
                          navigateSpa(project.articlePath);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-gold hover:text-gold-hover transition-colors"
                      >
                        <span>{lang === 'es' ? project.articleLabelEs : project.articleLabelEn}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>

                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-stone-400 hover:text-white transition-colors"
                          >
                            <span>{lang === 'es' ? 'En vivo' : 'Live'}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href="/contacto"
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                            e.preventDefault();
                            navigateSpa('/contacto');
                          }}
                          className="px-3 py-1.5 bg-white/5 hover:bg-gold hover:text-black border border-white/10 hover:border-gold text-stone-200 rounded-sm text-[11px] font-mono font-bold uppercase tracking-wider transition-colors"
                        >
                          {lang === 'es' ? 'Cotizar similar' : 'Quote similar'}
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <>
          {/* Casos de Estudio Destacados (análisis periodístico + ficha técnica) */}
          {Object.values(caseStudies).length > 0 && (
            <section className="space-y-6" aria-labelledby="featured-cases-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1 text-left">
                  <span className="text-gold font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
                    {lang === 'es' ? 'Análisis y Ficha Técnica' : 'Editorial Analysis & Specs'}
                  </span>
                  <h2 id="featured-cases-heading" className="text-xl md:text-2xl font-bold text-white font-display tracking-tight">
                    {lang === 'es' ? 'Casos de estudio destacados' : 'Featured case studies'}
                  </h2>
                </div>
                <p className="text-xs text-stone-400 font-mono">
                  {lang === 'es' ? 'Contexto periodístico, retos de campo y flujo de postproducción' : 'Journalistic context, field challenges & post-production'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.values(caseStudies).map((cs, index) => (
                  <button
                    key={cs.id}
                    type="button"
                    onClick={() => openCaseStudy(cs.id)}
                    className="group text-left bg-white/[0.02] border border-white/10 hover:border-gold/50 rounded-sm overflow-hidden transition-all duration-300 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0a0a0a] relative">
                      <SizedImg
                        src={cs.imageUrl}
                        alt={lang === 'es' ? cs.title : cs.titleEn}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 border border-white/15 text-[10px] font-mono font-bold uppercase tracking-widest text-gold rounded-sm">
                        0{index + 1} · {lang === 'es' ? 'Caso de estudio' : 'Case study'}
                      </span>
                    </div>
                    <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-white group-hover:text-gold transition-colors font-display leading-snug">
                          {lang === 'es' ? cs.title : cs.titleEn}
                        </h3>
                        <p className="text-xs md:text-sm text-stone-400 leading-relaxed line-clamp-2">
                          {lang === 'es' ? cs.subtitleEs : cs.subtitleEn}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                        <span className="text-stone-500 truncate pr-3">{lang === 'es' ? cs.roleEs : cs.roleEn}</span>
                        <span className="inline-flex items-center gap-1 text-gold font-bold uppercase tracking-wider shrink-0">
                          {lang === 'es' ? 'Leer caso' : 'Read case'}
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          <div className="space-y-10 md:space-y-12 pt-4 border-t border-white/10">
            <h2 className="text-xl md:text-2xl font-bold text-white font-display tracking-tight">
              {lang === 'es' ? 'Catálogo completo de proyectos' : 'Complete project catalog'}
            </h2>
            <PortfolioFilters
              lang={lang}
              items={portfolioItems}
              filters={portfolioFilters}
              onFilterChange={setPortfolioFilters}
            />

            <Suspense fallback={<LoadingFallback />}>
              <PortfolioGrid
                items={portfolioItems}
                lang={lang}
                t={t}
                filters={portfolioFilters}
                onFilterChange={setPortfolioFilters}
                onViewCaseStudy={openCaseStudy}
              />
            </Suspense>
          </div>

          {/* Proceso de Producción (estilo agencia creativa Onovo/Ashley) */}
          <section className="border-t border-white/10 pt-12 space-y-8" aria-labelledby="portfolio-process-heading">
            <div className="space-y-2 text-left">
              <span className="text-gold font-mono text-xs font-bold uppercase tracking-[0.2em]">
                {lang === 'es' ? 'Metodología de Rodaje' : 'Production Workflow'}
              </span>
              <h2 id="portfolio-process-heading" className="text-2xl font-bold text-white font-display">
                {lang === 'es' ? 'Cómo abordamos cada historia' : 'How we craft every story'}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  icon: Sparkles,
                  titleEs: 'Preproducción e Investigación',
                  titleEn: 'Pre-production & Research',
                  descEs: 'Definición de enfoque periodístico, scouting de locaciones en Bolivia, permisos y plan técnico de cámara y sonido.',
                  descEn: 'Editorial angle definition, location scouting in Bolivia, permits, and camera/sound technical planning.',
                },
                {
                  num: '02',
                  icon: Film,
                  titleEs: 'Rodaje en Terreno',
                  titleEn: 'Field Production',
                  descEs: 'Captura 4K y Full HD multicámara propia (o gestión de renta local de cámaras cine según escala) y audio inalámbrico Rode Wireless GO 3 con respaldo.',
                  descEn: 'In-house 4K and multi-camera Full HD capture (or local cinema gear rental on request) plus clean Rode Wireless GO 3 wireless audio with backup.',
                },
                {
                  num: '03',
                  icon: Clapperboard,
                  titleEs: 'Montaje, Color y Entrega',
                  titleEn: 'Editing, Color & Delivery',
                  descEs: 'Narrativa precisa en Premiere / DaVinci Resolve, corrección de color, mezcla de loudness broadcast y masters listos.',
                  descEn: 'Sharp storytelling in Premiere / DaVinci Resolve, color grading, broadcast loudness mixing, and final masters.',
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="bg-white/[0.02] border border-white/10 rounded-sm p-6 space-y-4 text-left hover:border-gold/30 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-gold tracking-widest">{step.num}</span>
                      <Icon className="w-5 h-5 text-gold/80" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-white font-display">
                      {lang === 'es' ? step.titleEs : step.titleEn}
                    </h3>
                    <p className="text-xs md:text-sm text-stone-400 leading-relaxed font-light">
                      {lang === 'es' ? step.descEs : step.descEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
            </>
          )}
        </>
      )}

      <div className="pb-8" />
    </div>
  );
}
