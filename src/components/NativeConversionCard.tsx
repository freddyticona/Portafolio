/**
 * @license SPDX-License-Identifier: Apache-2.0
 *
 * NativeConversionCard — tarjeta editorial al cierre de artículos y guías.
 * Objetivo: reciclaje interno de audiencia para AdSense. Para guías muestra las
 * 2 o 3 guías relacionadas (mismo ecosistema de trámites) para que el lector
 * consuma más páginas por sesión en lugar de partir tras leer una. Para
 * artículos de blog mantiene sugerencias editoriales de servicios (packs/LUTs).
 */
import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, AlertCircle, BookOpen } from 'lucide-react';
import { PortfolioEvents } from '../lib/analytics';
import { loadBlogPosts } from '../data/loader';
import type { BlogPost } from '../types';

interface Props {
  lang: 'es' | 'en';
  title: string;
  category?: string;
  isGuide?: boolean;
  slug?: string;
  onNavigate?: (post: BlogPost) => void;
}

interface ServiceCta {
  kind: 'service';
  href: string;
  labelEs: string;
  labelEn: string;
  isStore: boolean;
}

const GUIDE_CATEGORY = 'Guías y Trámites';

const STOP_WORDS = new Set([
  'como', 'sacar', 'guia', 'guias', '2026', 'certificado', 'requisitos', 'costos', 'paso', 'para',
  'del', 'la', 'el', 'los', 'las', 'en', 'de', 'un', 'una', 'todo', 'sobre', 'viaje', 'viajes',
  'permiso', 'permisos', 'viajero', 'ciudadania', 'extranjero', 'extranjera', 'menor', 'menores',
  'nacimiento', 'defuncion', 'matrimonio', 'trabajo', 'laboral', 'estado', 'procedimiento', 'procedimientos',
]);

function tokenize(text: string): Set<string> {
  return new Set(
    ((text || '').toLowerCase().match(/[a-záéíóúñü]{3,}/g) || [])
      .map((w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
      .filter((w) => w.length > 2 && !STOP_WORDS.has(w))
  );
}

/**
 * Calcula las guías relacionadas (2-3) para el ecosistema de trámites:
 * puntuación por solapamiento de palabras clave entre el título actual y los
 * candidatos (mismo idioma + categoría "Guías y Trámites"), excluyendo la propia.
 */
export function getRelatedGuides(
  posts: BlogPost[],
  title: string,
  category: string | undefined,
  isGuide: boolean,
  currentSlug?: string,
  count = 3
): BlogPost[] {
  if (!isGuide || posts.length === 0) return [];
  const pool = posts.filter((p) => (p.categoryEs || '').trim().toLowerCase() === GUIDE_CATEGORY.toLowerCase());
  const currentTokens = tokenize(`${title} ${category || ''}`);
  const scored = pool
    .filter((p) => p.slug !== currentSlug)
    .map((p) => {
      const pTokens = tokenize(`${p.titleEs} ${p.titleEn} ${p.excerptEs} ${p.excerptEn}`);
      let score = 0;
      for (const t of currentTokens) if (pTokens.has(t)) score += 2;
      for (const t of pTokens) if (currentTokens.has(t)) score += 1;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score || new Date(b.p.date).getTime() - new Date(a.p.date).getTime());

  const related = scored.filter((s) => s.score > 0).slice(0, count).map((s) => s.p);
  if (related.length > 0) return related;
  // Fallback: otros guías ordenados por fecha.
  return pool
    .filter((p) => p.slug !== currentSlug)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, count);
}

/** Destino contextual para artículos de blog (packs, LUTs, servicios). Sin App móvil. */
export function serviceForPost(title: string): ServiceCta {
  const t = (title || '').toLowerCase();
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  // Guiones, hooks y Reels → pack de guiones (sutil, solo en artículos de blog).
  if (has('guion', 'guión', 'hook', 'script', 'reel', 'viral', 'copy')) {
    return { kind: 'service', href: '/tienda/pack-guiones-hooks-reels', labelEs: 'Pack de Guiones y Hooks', labelEn: 'Scripts & Hooks Pack', isStore: true };
  }
  // Color, LUTs y corrección → pack de LUTs.
  if (has('lut', 'color', 'colorización', 'gradación', 'corrección de color', 'davinci', 'premiere')) {
    return { kind: 'service', href: '/tienda/pack-luts-cinematograficos', labelEs: 'Pack de LUTs', labelEn: 'LUTs Pack', isStore: true };
  }
  // El resto enlaza a servicios reales (discreto, sin presión).
  if (has('ia', 'inteligencia artificial', 'ai', 'motion', 'animacion', 'animación')) {
    return { kind: 'service', href: '/servicios/animacion-ia', labelEs: 'Animación con IA', labelEn: 'AI animation', isStore: false };
  }
  if (has('edicion', 'edición', 'montaje', 'editing')) {
    return { kind: 'service', href: '/servicios/edicion-preexistente', labelEs: 'Edición de video', labelEn: 'Video editing', isStore: false };
  }
  if (has('foto', 'camara', 'cámara', 'luz', 'iluminacion', 'iluminación', 'photography')) {
    return { kind: 'service', href: '/servicios/cobertura-fotografica', labelEs: 'Cobertura fotográfica', labelEn: 'Photo coverage', isStore: false };
  }
  if (has('documental', 'reportaje', 'cobertura', 'periodism', 'documentary')) {
    return { kind: 'service', href: '/servicios/reportaje-impacto', labelEs: 'Reportajes de impacto', labelEn: 'Impact reportages', isStore: false };
  }
  return { kind: 'service', href: '/servicios/plan-capsulas-difusion', labelEs: 'Cápsulas y difusión', labelEn: 'Short-form video & distribution', isStore: false };
}

export default function NativeConversionCard({ lang, title, category, isGuide, slug, onNavigate }: Props) {
  const es = lang === 'es';

  // ─── Guías: módulo de Guías Relacionadas y Siguiente Paso (carga diferida) ─
  const [relatedGuides, setRelatedGuides] = useState<BlogPost[]>([]);

  useEffect(() => {
    if (!isGuide) return;
    let alive = true;
    loadBlogPosts()
      .then((posts) => {
        if (!alive) return;
        setRelatedGuides(getRelatedGuides(posts, title, category, true, slug, 3));
      })
      .catch(() => {
        if (alive) setRelatedGuides([]);
      });
    return () => { alive = false; };
  }, [title, category, isGuide, slug]);

  if (isGuide) {
    const heading = es ? 'Sigue con estas guías' : 'Keep going with these guides';
    const copy = es
      ? 'Estos trámites suelen encadenarse: mientras gestionas una fecha, revisa los complementarios que van apareciendo en el mismo organismo.'
      : 'These procedures often chain: while you manage one deadline, check the complementary ones that keep appearing at the same agency.';

    return (
      <aside className="mt-10 bg-gold/[0.04] border border-gold/25 rounded-sm p-5 md:p-6 space-y-5">
        <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gold">
          <BookOpen className="w-3.5 h-3.5" />
          {es ? 'Guías relacionadas' : 'Related guides'}
        </span>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white font-display">{heading}</h3>
          <p className="text-sm text-stone-300 leading-relaxed">{copy}</p>
        </div>
        {relatedGuides.length > 0 ? (
          <ul className="space-y-3">
            {relatedGuides.map((g, i) => (
              <li key={g.id}>
                <a
                  href={`/guias/${g.slug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate?.(g); }}
                  className="group block bg-white/[0.02] border border-white/10 hover:border-gold/40 rounded-sm p-3 transition-all duration-200"
                >
                  <span className="text-[9px] font-mono uppercase tracking-widest text-gold/70">
                    {es ? `Guía relacionada ${String(i + 1).padStart(2, '0')}` : `Related guide ${String(i + 1).padStart(2, '0')}`}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white group-hover:text-gold transition-colors font-display leading-snug">
                    {es ? g.titleEs : g.titleEn}
                  </span>
                  <span className="mt-1.5 block text-[11px] text-stone-400 leading-relaxed line-clamp-2">
                    {es ? g.excerptEs : g.excerptEn}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-widest text-gold group-hover:text-gold-hover transition-colors">
                    {es ? 'Leer guía' : 'Read guide'}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <a
            href="/guias"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
          >
            {es ? 'Ver todas las guías' : 'See all guides'}
            <ArrowRight className="w-3 h-3" />
          </a>
        )}
        <p className="text-[10px] font-mono text-stone-500 flex items-center gap-1.5">
          <AlertCircle className="w-3 h-3 text-stone-500" />
          {es
            ? 'La información es independiente y no representa a entidades del Estado Pluriniano de Bolivia; verifica siempre en fuentes oficiales.'
            : 'Information is independent and does not represent Plurinational State of Bolivia entities; always verify with official sources.'}
        </p>
      </aside>
    );
  }

  // ─── Artículos de blog: sugerencia editorial de servicio ────────────────
  const cta = serviceForPost(title);
  const href = cta.href;
  const label = es ? cta.labelEs : cta.labelEn;

  return (
    <aside className="mt-10 bg-gold/[0.04] border border-gold/25 rounded-sm p-5 md:p-6 space-y-4">
      <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gold">
        <Sparkles className="w-3.5 h-3.5" />
        {es ? 'Recomendado para ti' : 'Recommended for you'}
      </span>
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-white font-display">{es ? 'Lleva esto a tu marca' : 'Put this to work for your brand'}</h3>
        <p className="text-sm text-stone-300 leading-relaxed">
          {es
            ? `Trabajo de forma personalizada en La Paz y todo Bolivia. Cotiza ${cta.labelEs.toLowerCase()} con precios claros y entrega en 3 a 5 días.`
            : `I work one-on-one in La Paz and across Bolivia. Quote ${cta.labelEn.toLowerCase()} with clear prices and a 3 to 5 day turnaround.`}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={href}
          onClick={() => (cta.isStore ? PortfolioEvents.viewItem(label) : PortfolioEvents.selectService(label, undefined))}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-hover text-black font-bold rounded-sm transition-colors"
        >
          {es
            ? (cta.isStore ? `Ver ${cta.labelEs.toLowerCase()}` : `Cotizar ${cta.labelEs.toLowerCase()}`)
            : (cta.isStore ? `View ${cta.labelEn.toLowerCase()}` : `Quote ${cta.labelEn.toLowerCase()}`)}
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href={cta.isStore ? '/tienda' : '/servicios'}
          className="text-xs font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
        >
          {cta.isStore
            ? (es ? 'Ver toda la tienda →' : 'See the whole store →')
            : (es ? 'Ver todos los servicios →' : 'See all services →')}
        </a>
      </div>
      {category && (
        <p className="text-[10px] font-mono text-stone-500">
          {es ? 'Relacionado con' : 'Related to'}: {category}
        </p>
      )}
    </aside>
  );
}
