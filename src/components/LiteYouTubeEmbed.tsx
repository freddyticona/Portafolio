/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * LiteYouTubeEmbed — Fachada ligera (click-to-load) para videos de YouTube.
 * Evita descargar ~500 KB de JS de YouTube hasta que el usuario pulsa Play,
 * mejorando LCP, TBT y Core Web Vitals sin perder funcionalidad.
 */
import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface LiteYouTubeEmbedProps {
  /** ID de YouTube (ej. "6CL4rVpVOYU") o URL completa de embed/watch. */
  videoUrlOrId: string;
  title: string;
  posterUrl?: string;
  lang?: 'es' | 'en';
  className?: string;
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const embedMatch = trimmed.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];
  return null;
}

export default function LiteYouTubeEmbed({
  videoUrlOrId,
  title,
  posterUrl,
  lang = 'es',
  className = '',
}: LiteYouTubeEmbedProps) {
  const [activated, setActivated] = useState(false);
  const videoId = extractYouTubeId(videoUrlOrId);

  // Fallback seguro si no es una URL/ID estándar de YouTube
  if (!videoId) {
    return (
      <div className={`aspect-video w-full relative overflow-hidden bg-[#050505] ${className}`}>
        <iframe
          src={videoUrlOrId}
          title={title}
          className="absolute inset-0 w-full h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  const embedSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
  const thumbSrc = posterUrl || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  if (activated) {
    return (
      <div className={`aspect-video w-full relative overflow-hidden bg-[#050505] ${className}`}>
        <iframe
          src={embedSrc}
          title={title}
          className="absolute inset-0 w-full h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActivated(true)}
      aria-label={lang === 'es' ? `Reproducir video: ${title}` : `Play video: ${title}`}
      className={`group aspect-video w-full relative overflow-hidden bg-[#050505] text-left cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${className}`}
    >
      <img
        src={thumbSrc}
        alt={title}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover brightness-75 group-hover:brightness-90 group-hover:scale-[1.02] transition-all duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="w-16 h-16 rounded-full bg-gold text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
          <Play className="w-7 h-7 fill-black ml-1" aria-hidden="true" />
        </span>
      </div>
      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-sm bg-black/80 border border-white/15 text-[10px] font-mono uppercase tracking-widest text-stone-200">
        {lang === 'es' ? 'Ver video en YouTube' : 'Play on YouTube'}
      </span>
    </button>
  );
}
