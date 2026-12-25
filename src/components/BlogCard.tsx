/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BlogPost, ContentType } from '../types';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import LazyImage from './LazyImage';
import { formatPostDate, isRecentPostDate } from '../lib/date';

interface BlogCardProps {
  post: BlogPost;
  lang: 'es' | 'en';
  t: any;
  onClick: () => void;
  key?: string | number;
}

export default function BlogCard({ post, lang, t, onClick }: BlogCardProps) {
  const isNew = isRecentPostDate(post.date, 48);
  const route = post.categoryEs === 'Guías y Trámites' ? 'guias' : 'blog';
  const href = `/${route}/${post.slug}`;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Clic normal: navega el router SPA. Modificadores y clic central
    // conservan el comportamiento nativo del navegador (pestaña nueva, etc.).
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onClick();
  };

  const contentTypeLabels: Record<ContentType, { es: string; en: string }> = {
    news: { es: 'NOTICIA', en: 'NEWS' },
    analysis: { es: 'ANÁLISIS', en: 'ANALYSIS' },
    opinion: { es: 'OPINIÓN', en: 'OPINION' },
    reportage: { es: 'REPORTAJE', en: 'REPORTAGE' },
    'behind-scenes': { es: 'DETRÁS DE CÁMARAS', en: 'BEHIND THE SCENES' },
    culture: { es: 'CULTURA', en: 'CULTURE' },
    blog: { es: 'BLOG', en: 'BLOG' }
  };
  const contentTypeColors: Record<ContentType, string> = {
    news: 'text-gold border-gold/30 bg-gold/10',
    analysis: 'text-gold border-gold/30 bg-gold/10',
    opinion: 'text-gold border-gold/30 bg-gold/10',
    reportage: 'text-gold border-gold/30 bg-gold/10',
    'behind-scenes': 'text-gold border-gold/30 bg-gold/10',
    culture: 'text-gold border-gold/30 bg-gold/10',
    blog: 'text-gold border-gold/30 bg-gold/10'
  };

  return (
    <a
      href={href}
      className="card-3d-light group cursor-pointer bg-white/[0.02] border border-white/5 rounded-sm overflow-hidden hover:border-gold/30 active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-gold transition-all duration-300 hover:shadow-xl hover:shadow-gold/2 flex flex-col justify-between animate-fade-in-up"
      onClick={handleClick}
      aria-label={lang === 'es' ? post.titleEs : post.titleEn}
      id={`blog-post-card-${post.id}`}
    >
      <div className="space-y-4">
        {/* Post image */}
        <div className="aspect-video w-full overflow-hidden bg-[#050505] relative">
          <LazyImage
            src={post.imageUrl}
            alt={lang === 'es' ? post.titleEs : post.titleEn}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
            <div className="flex flex-wrap gap-1.5 min-w-0">
              <span className="bg-[#050505]/90 backdrop-blur-sm border border-white/10 text-[11px] sm:text-xs font-mono tracking-wider font-bold uppercase text-gold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm">
                {lang === 'es' ? post.categoryEs : post.categoryEn}
              </span>
              {post.contentType && (
                <span className={`bg-[#050505]/90 backdrop-blur-sm text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm border ${contentTypeColors[post.contentType]}`}>
                  {lang === 'es' ? contentTypeLabels[post.contentType].es : contentTypeLabels[post.contentType].en}
                </span>
              )}
            </div>
            {isNew && (
              <span className="shrink-0 bg-gold text-black text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest px-2 py-0.5 sm:py-1 rounded-sm shadow-md">
                {lang === 'es' ? 'NUEVO' : 'NEW'}
              </span>
            )}
          </div>
        </div>

        {/* Post content */}
        <div className="px-5 text-left space-y-2">
          {/* Metadata */}
          <div className="flex items-center gap-4 text-xs font-mono text-stone-500">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {lang === 'es' ? post.readTimeEs : post.readTimeEn}
            </span>
          </div>

          <h3 className="text-base md:text-lg font-bold text-white tracking-tight leading-snug group-hover:text-gold transition-colors duration-200 line-clamp-2 font-display">
            {lang === 'es' ? post.titleEs : post.titleEn}
          </h3>
          
          <p className="text-xs text-stone-400 leading-relaxed font-light line-clamp-3">
            {lang === 'es' ? post.excerptEs : post.excerptEn}
          </p>
        </div>
      </div>

      {/* Card footer / CTA */}
      <div className="p-5 pt-3 text-left">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gold group-hover:translate-x-1 transition-all duration-300">
          <span>{t.readMore}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </a>
  );
}