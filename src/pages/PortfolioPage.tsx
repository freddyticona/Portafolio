/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { ArrowUpRight, Clapperboard, Film, Sparkles } from 'lucide-react';
import { TranslationT } from '../types.translation';
import { portfolioItems, caseStudies } from '../translations';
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
}

export default function PortfolioPage({
  lang,
  t,
  activeCaseStudyId,
  setActiveCaseStudyId,
  portfolioFilters,
  setPortfolioFilters,
}: PortfolioPageProps) {
  const activeCaseStudy = activeCaseStudyId ? caseStudies[activeCaseStudyId] : null;


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10 md:space-y-12 animate-fadeIn">

      {activeCaseStudy ? (
        <Suspense fallback={<LoadingFallback />}>
          <CaseStudyDetail
            caseStudy={activeCaseStudy}
            lang={lang}
            t={t}
            onBack={() => {
              setActiveCaseStudyId(null);
              scrollToTop();
            }}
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
                <div className="text-2xl font-extrabold text-white font-display">BO · RU</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 mt-1">
                  {lang === 'es' ? 'Coberturas' : 'Coverage'}
                </div>
              </div>
            </div>
          </header>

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
                    onClick={() => {
                      setActiveCaseStudyId(cs.id);
                      scrollToTop();
                    }}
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
                onViewCaseStudy={(id) => {
                  setActiveCaseStudyId(id);
                  scrollToTop();
                }}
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
                  descEs: 'Captura multicámara Full HD (doble Nikon D5100 o cine Sony FX9/FS7 según escala) y audio inalámbrico limpio con respaldo.',
                  descEn: 'Multi-camera Full HD capture (dual Nikon D5100 or Sony FX9/FS7 by scale) and clean wireless audio with backup.',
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

      <div className="pb-8" />
    </div>
  );
}
