/**
 * ShowreelBlock — bloque destacado con carga de video bajo demanda.
 *
 * El <video> se renderiza sin `src` y con `preload="none"`. El archivo WebM o
 * MP4 solo se asigna al hacer clic, así la descarga inicial de video es 0 KB.
 * El póster WebP y las dimensiones explícitas evitan CLS.
 */
import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Loader2, Play } from 'lucide-react';
import { YOUTUBE_VIDEOS } from '../../config';

const POSTER = '/images/showreel/SHOWREEL_POSTER_1280.WEBP';
const WEBM = '/media/SHOWREEL_2026_720P.WEBM';
const MP4 = '/media/SHOWREEL_2026_720P.MP4';
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEOS.videos[0].id}`;

const COPY = {
  es: {
    eyebrow: 'Showreel 2026 · 30 s',
    title: 'Cámara, campo y montaje en una sola pieza',
    text: 'Documentales, coberturas y producción televisiva filmada en Bolivia por Freddy Ticona.',
    play: 'Reproducir showreel',
    loading: 'Cargando video…',
    fallback: 'Si no se reproduce aquí, ábrelo en YouTube',
    error: 'No se pudo cargar el video local.',
  },
  en: {
    eyebrow: '2026 showreel · 30 s',
    title: 'Camera, field work and editing in one cut',
    text: 'Documentaries, field coverage and TV production filmed in Bolivia by Freddy Ticona.',
    play: 'Play showreel',
    loading: 'Loading video…',
    fallback: 'If it does not play here, watch it on YouTube',
    error: 'The local video could not be loaded.',
  },
} as const;

interface ShowreelBlockProps {
  lang?: 'es' | 'en';
}

export default function ShowreelBlock({ lang = 'es' }: ShowreelBlockProps) {
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copy = COPY[lang];

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  const start = (source: string) => {
    const video = videoRef.current;
    if (!video) return;

    setBuffering(true);
    setPlaying(true);
    setFailed(false);
    video.src = source;
    video.load();
    const attempt = video.play();
    if (attempt) {
      attempt.catch(() => {
        if (source === WEBM) start(MP4);
        else {
          setBuffering(false);
          setFailed(true);
        }
      });
    }
  };

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    const preferred = video.canPlayType('video/webm; codecs="vp9"') ? WEBM : MP4;
    start(preferred);
  };

  return (
    <div className="bento-card grid overflow-hidden rounded-xl md:grid-cols-[1.35fr_1fr]">
      <div className="relative aspect-video overflow-hidden bg-black md:aspect-auto md:min-h-[260px]">
        <video
          ref={videoRef}
          width={1280}
          height={720}
          poster={POSTER}
          preload="none"
          playsInline
          controls={playing}
          aria-label={copy.title}
          onCanPlay={() => setBuffering(false)}
          onPlaying={() => setBuffering(false)}
          onWaiting={() => setBuffering(true)}
          onEnded={() => {
            setPlaying(false);
            setBuffering(false);
          }}
          onError={() => {
            setBuffering(false);
            setFailed(true);
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {buffering && !failed && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-black/55 backdrop-blur-[2px]"
          >
            <Loader2 className="h-7 w-7 animate-spin text-gold" aria-hidden="true" />
            <span className="caption-1 text-stone-200">{copy.loading}</span>
          </div>
        )}

        {!playing && (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={copy.play}
            className="group absolute inset-0 z-10 flex items-center justify-center bg-black/20 transition-colors duration-300 hover:bg-black/10 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-black/70 text-gold backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 group-active:scale-[0.98]">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-col justify-center gap-3 p-6 md:p-8">
        <span className="caption-1 font-mono uppercase tracking-[0.18em] text-gold">{copy.eyebrow}</span>
        <h3 className="heading-5 text-balance text-white">{copy.title}</h3>
        <p className="body-2 text-pretty text-stone-400">{copy.text}</p>
        {failed && (
          <p role="alert" className="caption-1 text-stone-300">
            {copy.error}{' '}
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4">
              {copy.fallback}
            </a>
          </p>
        )}
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="caption-1 inline-flex w-fit items-center gap-1 border-t border-white/10 pt-4 text-stone-400 transition-colors duration-300 hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
        >
          {lang === 'es' ? 'Ver versión completa en YouTube' : 'Watch the full version on YouTube'}
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
