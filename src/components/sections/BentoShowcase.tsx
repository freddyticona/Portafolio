/**
 * BentoShowcase — grilla asimétrica de casos reales para la home.
 *
 * Usa `motion/react` (paquete `motion` ya instalado) en lugar de añadir
 * `framer-motion` como dependencia duplicada. Expone las mismas APIs:
 * `layoutId`, `useReducedMotion`, `AnimatePresence` y transiciones spring.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Download, ExternalLink, Play, X } from 'lucide-react';
import SizedImg from '../SizedImg';
import ShowreelBlock from './ShowreelBlock';
import {
  BENTO_FILTERS,
  bentoProjects,
  type BentoFilterId,
  type BentoProject,
} from '../../data/bentoProjects';
import type { PageId } from '../../types';

interface BentoShowcaseProps {
  lang?: 'es' | 'en';
  onNavigate?: (page: PageId) => void;
}

const SPRING = { type: 'spring' as const, stiffness: 320, damping: 26 };

const COPY = {
  es: {
    eyebrow: 'Trabajos destacados',
    title: 'Audiovisual, diseño e IA en casos reales',
    subtitle:
      'Coberturas, identidades y herramientas creadas y documentadas por Freddy Ticona. Cada tarjeta abre el caso completo.',
    viewCase: 'Ver caso',
    emptyTitle: 'No hay casos en este filtro',
    emptyText: 'Prueba con otra categoría para ver el catálogo completo.',
    all: 'Ver todo',
    portfolio: 'Ver portafolio completo',
    gallery: 'Ver galería',
    close: 'Cerrar caso',
    year: 'Año',
    tools: 'Etiquetas',
    watch: 'Ver video',
    openPdf: 'Abrir documento',
    viewPiece: 'Ver pieza',
    readCase: 'Leer caso',
    focusHint: 'Pulsa Esc para cerrar',
  },
  en: {
    eyebrow: 'Featured work',
    title: 'Audiovisual, design and AI in real cases',
    subtitle:
      'Coverage, identities and tools created and documented by Freddy Ticona. Every card opens the full case.',
    viewCase: 'View case',
    emptyTitle: 'No cases in this filter',
    emptyText: 'Try another category to see the full catalogue.',
    all: 'View all',
    portfolio: 'View full portfolio',
    gallery: 'View gallery',
    close: 'Close case',
    year: 'Year',
    tools: 'Tags',
    watch: 'Watch video',
    openPdf: 'Open document',
    viewPiece: 'View piece',
    readCase: 'Read case',
    focusHint: 'Press Esc to close',
  },
} as const;

function actionLabel(detail: BentoProject['detail'], lang: 'es' | 'en') {
  const copy = COPY[lang];
  if (detail === 'video') return copy.watch;
  if (detail === 'document') return copy.openPdf;
  if (detail === 'article') return copy.readCase;
  return copy.viewPiece;
}

export default function BentoShowcase({ lang = 'es', onNavigate }: BentoShowcaseProps) {
  const [filter, setFilter] = useState<BentoFilterId>('all');
  const [active, setActive] = useState<BentoProject | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion() ?? false;
  const copy = COPY[lang];

  const visible = useMemo(
    () => (filter === 'all' ? bentoProjects : bentoProjects.filter((project) => project.group === filter)),
    [filter]
  );

  const galleryLength = active?.gallery?.length ?? 0;

  const openProject = (project: BentoProject) => {
    setGalleryIndex(0);
    setActive(project);
  };

  useEffect(() => {
    if (!active) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (galleryLength > 1 && event.key === 'ArrowRight') {
        event.preventDefault();
        setGalleryIndex((index) => (index + 1) % galleryLength);
      }
      if (galleryLength > 1 && event.key === 'ArrowLeft') {
        event.preventDefault();
        setGalleryIndex((index) => (index - 1 + galleryLength) % galleryLength);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [active, galleryLength]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const isExternalLink = Boolean(active && /^https?:\/\//i.test(active.href));
  const mediaSrc = active?.gallery?.[galleryIndex] ?? active?.image ?? '';

  return (
    <section
      id="proyectos-destacados"
      aria-labelledby="bento-title"
      className="bento-atmosphere relative isolate overflow-hidden py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl space-y-3">
          <span className="caption-1 text-gold">{copy.eyebrow}</span>
          <h2 id="bento-title" className="heading-2 text-balance text-white">
            {copy.title}
          </h2>
          <p className="body-2 max-w-2xl text-pretty text-stone-400">{copy.subtitle}</p>
        </header>

        <ShowreelBlock lang={lang} />

        <div
          role="group"
          aria-label={lang === 'es' ? 'Filtrar proyectos' : 'Filter projects'}
          className="flex flex-wrap gap-2"
        >
          {BENTO_FILTERS.map((option) => {
            const isActive = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(option.id)}
                className={`caption-1 relative overflow-hidden rounded-sm border px-3 py-2 transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-gold ${
                  isActive
                    ? 'border-gold text-black'
                    : 'border-white/10 bg-white/[0.02] text-stone-400 hover:border-gold/50 hover:text-gold'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="bento-filter-indicator"
                    aria-hidden="true"
                    className="absolute inset-0 bg-gold"
                    transition={reduced ? { duration: 0 } : SPRING}
                  />
                )}
                <span className="relative z-10">{lang === 'es' ? option.labelEs : option.labelEn}</span>
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <div role="status" className="space-y-3 rounded-xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="title-1 text-white">{copy.emptyTitle}</p>
            <p className="body-2 text-stone-400">{copy.emptyText}</p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="button-md bg-gold text-black hover:bg-gold-hover"
            >
              {copy.all}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[340px] md:grid-flow-dense">
            {visible.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  opacity: { duration: reduced ? 0 : 0.6 },
                  y: reduced ? { duration: 0 } : SPRING,
                  layout: reduced ? { duration: 0 } : SPRING,
                }}
                className={project.featured ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <motion.article
                  onPointerMove={handlePointerMove}
                  variants={{ hover: { y: -4 } }}
                  whileHover={reduced ? undefined : 'hover'}
                  transition={SPRING}
                  style={{ '--bento-accent': project.accentColor } as React.CSSProperties}
                  className="bento-card group relative h-full"
                  aria-label={`${project.title}. ${project.description}`}
                >
                  {!reduced && (
                    <span
                      aria-hidden="true"
                      className="bento-spotlight pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
                    />
                  )}

                  <div
                    className={`relative flex h-full flex-col ${project.featured ? 'md:flex-row' : ''}`}
                    style={{ backgroundColor: project.surfaceColor }}
                  >
                    <motion.div
                      className={`relative h-1/2 overflow-hidden md:h-full ${
                        project.featured ? 'md:w-3/5' : 'md:w-full'
                      }`}
                      variants={{ hover: { scale: 1.03 } }}
                      transition={SPRING}
                    >
                      <SizedImg
                        src={project.image}
                        alt={project.imageAlt}
                        aria-label={project.imageAlt}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        loading={index < 3 ? 'eager' : 'lazy'}
                        fetchPriority={index < 3 && project.featured ? 'high' : 'auto'}
                        decoding="async"
                        sizes={
                          project.featured
                            ? '(max-width: 767px) 100vw, (max-width: 1023px) 66vw, 50vw'
                            : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw'
                        }
                        className="absolute inset-0 h-full w-full object-contain p-3"
                      />
                      <span className="caption-1 absolute left-3 top-3 rounded-sm border border-white/10 bg-black/70 px-2 py-1 text-stone-200 backdrop-blur-sm">
                        {project.categoryLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className="caption-1 absolute right-3 top-3 font-mono tabular-nums text-stone-300/80"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </motion.div>

                    <div
                      className={`relative z-20 flex h-1/2 flex-col justify-between gap-3 p-4 md:p-6 ${
                        project.featured ? 'md:h-full md:w-2/5 md:justify-center' : 'md:h-full'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="caption-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-stone-500">
                          <span>{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.group === 'ia' ? 'Desarrollo & IA' : project.group === 'branding' ? 'Diseño & Branding' : 'Audiovisual & Motion'}</span>
                        </div>
                        <h3
                          className={`line-clamp-2 text-balance font-display font-semibold text-white transition-colors duration-300 group-hover:text-gold ${
                            project.featured ? 'heading-6' : 'title-1'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="body-2 line-clamp-2 text-pretty text-stone-400 md:line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex items-end justify-between gap-3">
                        <ul className="flex min-w-0 flex-wrap gap-1.5" aria-label={copy.tools}>
                          {project.tags.slice(0, 2).map((tag) => (
                            <li
                              key={tag}
                              className="caption-1 max-w-full truncate rounded-sm border border-white/10 bg-white/[0.03] px-2 py-1 text-stone-400"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                        <span
                          aria-hidden="true"
                          className="caption-1 inline-flex shrink-0 items-center gap-1 text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 translate-y-1"
                        >
                          {copy.viewCase}
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    aria-label={`${copy.viewCase}: ${project.title}`}
                    className="absolute inset-0 z-30 cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-gold"
                  />
                </motion.article>
              </motion.div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate?.('portafolio')}
            className="button-md border border-white/10 bg-white/[0.02] text-stone-300 hover:border-gold hover:bg-gold hover:text-black"
          >
            {copy.portfolio}
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.('galeria')}
            className="button-md border border-white/10 bg-white/[0.02] text-stone-300 hover:border-gold hover:bg-gold hover:text-black"
          >
            {copy.gallery}
          </button>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {active && (
            <motion.div
              key="bento-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="bento-modal-title"
              className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm md:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
              onClick={() => setActive(null)}
            >
              <motion.div
                className="relative my-4 w-full max-w-5xl rounded-xl border border-white/10 bg-[#111114] shadow-2xl"
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : 16 }}
                transition={reduced ? { duration: 0 } : SPRING}
              >
                <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#111114]/95 px-4 py-3 backdrop-blur md:px-6">
                  <span className="caption-1 text-gold">{active.categoryLabel}</span>
                  <div className="flex items-center gap-3">
                    <span className="caption-1 hidden text-stone-500 sm:inline">{copy.focusHint}</span>
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={() => setActive(null)}
                      aria-label={copy.close}
                      className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 bg-white/5 text-stone-200 transition-colors duration-300 hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-6 p-4 md:p-8">
                  <header className="space-y-2">
                    <div className="caption-1 text-stone-500">
                      {active.year} · {active.group === 'ia' ? 'Desarrollo & IA' : active.group === 'branding' ? 'Diseño & Branding' : 'Audiovisual & Motion'}
                    </div>
                    <h3 id="bento-modal-title" className="heading-4 text-balance text-white">
                      {active.title}
                    </h3>
                    <p className="body-2 text-pretty text-stone-400">{active.description}</p>
                  </header>

                  {active.detail === 'video' && active.videoUrl ? (
                    <div className="aspect-video overflow-hidden rounded-lg border border-white/10 bg-black">
                      <iframe
                        src={active.videoUrl}
                        title={active.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    </div>
                  ) : (
                    <div
                      className="flex min-h-[260px] items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black p-4"
                      style={{ backgroundColor: active.surfaceColor }}
                    >
                      <SizedImg
                        src={mediaSrc}
                        alt={active.imageAlt}
                        aria-label={active.imageAlt}
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, 900px"
                        className="max-h-[60vh] w-full object-contain"
                      />
                    </div>
                  )}

                  {galleryLength > 1 && (
                    <div className="space-y-2">
                      <p aria-live="polite" className="caption-1 font-mono tabular-nums text-stone-500">
                        {copy.gallery} · {galleryIndex + 1} / {galleryLength}
                      </p>
                      <div
                        role="group"
                        aria-label={copy.gallery}
                        className="flex gap-2 overflow-x-auto pb-1"
                      >
                        {active.gallery?.map((src, index) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setGalleryIndex(index)}
                            aria-label={`${copy.gallery} ${index + 1} de ${galleryLength}`}
                            aria-pressed={index === galleryIndex}
                            className={`shrink-0 rounded-sm border p-0.5 transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-gold ${
                              index === galleryIndex ? 'border-gold' : 'border-white/10 hover:border-gold/50'
                            }`}
                          >
                            <SizedImg
                              src={src}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              decoding="async"
                              className="h-16 w-24 rounded-sm object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    <p className="body-2 text-pretty text-stone-300">{active.longDescription}</p>
                    {active.facts.length > 0 && (
                      <ul className="flex flex-wrap gap-2">
                        {active.facts.slice(0, 8).map((fact) => (
                          <li
                            key={fact}
                            className="caption-1 rounded-sm border border-white/10 bg-white/[0.03] px-2 py-1 text-stone-400"
                          >
                            {fact}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                    <a
                      href={active.href}
                      target={isExternalLink ? '_blank' : undefined}
                      rel={isExternalLink ? 'noopener noreferrer' : undefined}
                      className="button-md bg-gold text-black hover:bg-gold-hover"
                    >
                      {active.detail === 'video' && <Play className="h-4 w-4" aria-hidden="true" />}
                      {active.detail === 'document' && <Download className="h-4 w-4" aria-hidden="true" />}
                      {(active.detail === 'article' || active.detail === 'image') && (
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      )}
                      {actionLabel(active.detail, lang)}
                    </a>
                    <button
                      type="button"
                      onClick={() => setActive(null)}
                      className="button-md border border-white/10 bg-white/[0.02] text-stone-300 hover:border-gold hover:text-gold"
                    >
                      {copy.close}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
