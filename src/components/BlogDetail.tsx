/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * BlogDetail.tsx - Página de detalle de artículo mejorada
 * 
 * Mejoras implementadas:
 * - Tabla de contenidos interactiva con scrollspy
 * - Sección de artículos relacionados mejorada
 * - Indicadores de confiabilidad Trust Project
 * - Optimización de imágenes con lazy loading
 * - Animaciones de entrada suaves
 */

import React, { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react';
import SizedImg from './SizedImg';
import { marked } from 'marked';
import { BlogPost } from '../types';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Share2,
  MessageSquare,
  Facebook,
  Twitter,
  Linkedin,
  X,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  Eye,
  ArrowUp,
  List,
  BookOpen,
  Send,
  Camera,
  User,
  Home,
  ChevronRight,
  ExternalLink,
  Heart,
  Mail,
  TrendingUp,
  Flame,
  Bookmark,
  Globe,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import NewsletterSignup from './NewsletterSignup';
// Los comentarios se cargan bajo demanda: su chunk (motion/react + UI) no debe
// competir con el contenido del artículo en la carga inicial.
const CommentSystem = lazy(() => import('./CommentSystem'));
import { injectStructuredData, generateArticleStructuredData, generateGuideFAQStructuredData } from '../lib/structuredData';
import { formatPostDate } from '../lib/date';
import { extractKeyPoints } from '../lib/summary';
import NativeConversionCard from './NativeConversionCard';
import AdSlot from './AdSlot';
import { CONTACT_INFO } from '../config';
import { PortfolioEvents } from '../lib/analytics';
import { loadBlogContent } from '../data/loader';

interface BlogDetailProps {
  post: BlogPost;
  lang: 'es' | 'en';
  t: any;
  onBack: () => void;
  onNavigate?: (post: BlogPost) => void;
  allPosts?: BlogPost[];
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

function calculateReadTime(content: string): string {
  const text = stripHtml(content);
  const wordsPerMinute = 200;
  const words = text.split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return `${minutes} min`;
}

export default function BlogDetail({ post, lang, t, onBack, onNavigate, allPosts }: BlogDetailProps) {
  const [showComments, setShowComments] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [showToc, setShowToc] = useState(true);
  const [copied, setCopied] = useState(false);
  const tocRefs = useRef<Record<string, HTMLElement>>({});
  const [activeGalleryImage, setActiveGalleryImage] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // ─── Contenido bajo demanda ─────────────────────────────────────────
  // Los metadatos (lista) ya no incluyen contentEs/contentEn: al abrir un
  // artículo se pide el cuerpo completo en su propio chunk.
  const [loadedContent, setLoadedContent] = useState<{ es: string; en: string } | null>(null);
  const [contentReady, setContentReady] = useState(Boolean(post.contentEs || post.contentEn));
  const [contentError, setContentError] = useState(false);

  useEffect(() => {
    if (post.contentEs || post.contentEn) {
      setLoadedContent({ es: post.contentEs ?? '', en: post.contentEn ?? '' });
      setContentReady(true);
      setContentError(false);
      return;
    }

    let alive = true;
    setContentReady(false);
    setContentError(false);

    loadBlogContent(post.id)
      .then((entry) => {
        if (!alive) return;
        setLoadedContent({ es: entry?.es ?? '', en: entry?.en ?? '' });
        setContentReady(true);
      })
      .catch((err) => {
        console.error('No se pudo cargar el contenido del artículo', err);
        if (!alive) return;
        setContentError(true);
        setContentReady(true);
      });

    return () => { alive = false; };
  }, [post.id, post.contentEs, post.contentEn]);

  // ─── Scroll Progress + Back to Top ──────────────────────────────────
  // Optimizado con rAF + ref directa para no re-renderizar en cada pixel de scroll
  // (evita parpadeo negro de iframes de YouTube al scrollear, que se producía al
  // hacer setState 60fps y forzar reconciliación del article-content).
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        if (progressRef.current) {
          progressRef.current.style.width = `${progress}%`;
          progressRef.current.setAttribute('aria-valuenow', String(Math.round(progress)));
        }
        setShowBackTop(scrollTop > 400);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  // ─── Compartir en redes sociales ────────────────────────────────────
  const shareUrl = window.location.href;
  const shareTitle = lang === 'es' ? post.titleEs : post.titleEn;

  const handleShare = (platform: string) => {
    const urls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      copy: shareUrl
    };
    if (platform === 'copy') {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      window.open(urls[platform], '_blank', 'width=600,height=400');
    }
  };

  // ─── Contenido HTML ─────────────────────────────────────────────────
  const rawContent = loadedContent ? loadedContent[lang] : '';

  const htmlContent = useMemo(() => {
    if (!rawContent) return '';
    const parsed = marked.parse(rawContent, { breaks: true });
    let html = typeof parsed === 'string' ? parsed : '';
    // El título ya se renderiza como <h1> en el header: se elimina el H1
    // inicial del contenido para no duplicarlo y se degradan los restantes.
    html = html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i, '');
    html = html.replace(/<(\/?)h1(\s[^>]*)?>/gi, '<$1h2$2>');
    // Pasada defensiva: **negrita** dentro de bloques HTML (marked no la procesa).
    html = html.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    // Tablas envueltas para evitar scroll horizontal en móvil.
    html = html.replace(/<table(\s[^>]*)?>/gi, (m) => `<div class="table-wrap">${m}`);
    html = html.replace(/<\/table>/gi, '</table></div>');
    // Mejorar IDs para TOC con contenido limpio
    let idx = 0;
    html = html.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (_match, attrs, p1) => {
      const cleanText = stripHtml(p1).toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const id = `section-${idx++}`;
      const classMatch = attrs.match(/\bclass="([^"]*)"/i);
      const className = classMatch ? ` class="${classMatch[1]}"` : '';
      tocRefs.current[id] = null; // Se asignará en useEffect
      return `<h2 id="${id}"${className}>${p1}</h2>`;
    });
    return html;
  }, [rawContent]);

  // Asignar refs para scrollspy
  useEffect(() => {
    Object.keys(tocRefs.current).forEach((id) => {
      const el = document.getElementById(id.replace('section-', ''));
      if (el) tocRefs.current[id] = el;
    });
  }, [htmlContent]);

  // Tuits embebidos: reemplaza cada blockquote.twitter-tweet por el iframe oficial
  // del embed de X (platform.twitter.com/embed/Tweet.html) — el mismo widget
  // interactivo real que genera widgets.js, pero inyectado directamente para no
  // depender de que el script externo cargue (evita bloqueos de región/anti-bot).
  useEffect(() => {
    const container = document.querySelector<HTMLElement>('.article-content');
    if (!container) return;

    const blockquotes = Array.from(container.querySelectorAll<HTMLElement>('blockquote.twitter-tweet'));
    if (!blockquotes.length) return;

    blockquotes.forEach((bq) => {
      if (bq.dataset.embedded) return;
      bq.dataset.embedded = '1';

      // Extraer el ID del tweet desde el enlace oficial (ref_src=twsrc%5Etfw)
      const links = Array.from(bq.querySelectorAll('a'));
      const tweetLink = links.find((a) => /\/status(?:es)?\/\d+/.test(a.href)) || links[links.length - 1];
      const idMatch = tweetLink ? tweetLink.href.match(/\/(?:status|statuses)\/(\d+)/) : null;
      const tweetId = idMatch ? idMatch[1] : '';

      if (!tweetId) return;

      // Envoltorio para el iframe del widget real de X
      const wrapper = document.createElement('div');
      wrapper.className = 'tweet-wrapper';

      const iframe = document.createElement('iframe');
      iframe.src = `https://platform.twitter.com/embed/Tweet.html?id=${tweetId}&theme=dark&hide_thread=true&align=center`;
      iframe.width = '100%';
      iframe.style.border = '0';
      iframe.style.overflow = 'hidden';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.minHeight = '200px';
      iframe.style.height = '520px';
      iframe.title = 'Tuit de X';
      iframe.loading = 'lazy';
      iframe.setAttribute('scrolling', 'no');
      wrapper.appendChild(iframe);

      // Ajustar altura según lo que notifique X (postMessage resize)
      const onResize = (event: MessageEvent) => {
        const data = event.data;
        if (data && typeof data === 'object' && data.type === 'resize' && event.source === iframe.contentWindow) {
          const h = Number(data.height);
          if (Number.isFinite(h) && h > 0) iframe.style.height = `${h}px`;
        }
      };
      window.addEventListener('message', onResize);

      bq.replaceWith(wrapper);
    });
  }, [htmlContent]);

  // ─── Structured Data + OG Tags para el artículo ────────────────────
  useEffect(() => {
    const title = lang === 'es' ? post.titleEs : post.titleEn;
    const category = lang === 'es' ? post.categoryEs : post.categoryEn;
    const shareUrl = window.location.href;

    // Inyectar JSON-LD del artículo como BlogPosting / TechArticle con autoría
    // de Freddy (Person) y publisher del portafolio.
    const isGuide = post.categoryEs === 'Guías y Trámites';
    const articleSchema = generateArticleStructuredData({
      title,
      description: lang === 'es' ? post.excerptEs : post.excerptEn,
      publishDate: post.date,
      modifiedDate: post.dateModified,
      author: 'Freddy Ticona Guzmán',
      image: post.imageUrl,
      url: shareUrl,
      category,
      keywords: [category].filter(Boolean) as string[],
      type: isGuide ? 'TechArticle' : 'BlogPosting',
    });
    // Las guías llevan además un FAQPage construido con sus propios H2/H3,
    // para obtener rich results en búsquedas de trámites de Bolivia.
    injectStructuredData(isGuide && rawContent
      ? [articleSchema, generateGuideFAQStructuredData(title, rawContent, lang)]
      : articleSchema);

    // Meta tags OG para artículo
    const setMeta = (prop: string, val: string) => {
      let el = document.querySelector(`meta[property="${prop}"]`) as HTMLMetaElement;
      if (!el) { el = document.createElement('meta'); el.setAttribute('property', prop); document.head.appendChild(el); }
      el.content = val;
    };
    setMeta('article:published_time', post.date);
    setMeta('article:modified_time', post.date);
    setMeta('article:section', category);
    setMeta('article:tag', category);
    if (post.source) setMeta('article:tag', post.source);

    // Restaurar al desmontar
    return () => {
      // Solo el script que inyectó este artículo: el querySelector genérico
      // podía borrar el schema de otra página ya renderizada.
      const articleSchema = document.getElementById('dynamic-structured-data');
      if (articleSchema) articleSchema.remove();

      ['article:published_time', 'article:modified_time', 'article:section', 'article:tag'].forEach(p => {
        const el = document.querySelector(`meta[property="${p}"]`);
        if (el) el.remove();
      });
    };
  }, [post, lang, rawContent]);

  // ─── Tiempo de lectura dinámico ─────────────────────────────────────
  const dynamicReadTime = useMemo(
    () => (rawContent ? calculateReadTime(rawContent) : (lang === 'es' ? post.readTimeEs : post.readTimeEn)),
    [rawContent, lang, post.readTimeEs, post.readTimeEn]
  );

  // ─── Resumen "en 3 puntos" (mejora la retención) ─────────────────────
  const keyPoints = useMemo(() => extractKeyPoints(rawContent, 3), [rawContent]);

  // ─── Tabla de Contenidos con scrollspy ─────────────────────────────────
  const tocItems = useMemo(() => {
    const items: { id: string; text: string }[] = [];
    const h2Regex = /<h2[^>]*>(.*?)<\/h2>/gi;
    let match;
    let index = 0;
    while ((match = h2Regex.exec(htmlContent)) !== null) {
      const text = stripHtml(match[1]);
      const id = `section-${index++}`;
      items.push({ id, text });
    }
    return items;
  }, [htmlContent]);

  // Scrollspy: resaltar sección activa en TOC
  const [activeTocId, setActiveTocId] = useState<string | null>(null);
  useEffect(() => {
    // Verificar si IntersectionObserver está disponible
    if (typeof IntersectionObserver === 'undefined') return;
    
    const elements = Object.values(tocRefs.current).filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveTocId(id);
          }
        });
      },
      { rootMargin: '-20% 0px -20% 0px' }
    );
    
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [htmlContent]);

  // ─── Artículos Relacionados mejorados ─────────────────────────────────
  const relatedPosts = useMemo(() => {
    if (!allPosts) return [];
    const cat = post.categoryEs || post.categoryEn || '';
    return allPosts
      .filter(p => p.id !== post.id && (p.categoryEs === cat || p.categoryEn === cat))
      .slice(0, 3);
  }, [allPosts, post]);

  // ─── Guías relacionadas (enlazado interno entre trámites) ──────────────
  const relatedGuides = useMemo(() => {
    if (!allPosts || post.categoryEs !== 'Guías y Trámites') return [];
    const stop = new Set(['como','sacar','bolivia','guia','guias','2026','certificado','requisitos','costos','paso','para','del','la','el','los','las','en','de','un','una','todo','sobre']);
    const words = new Set(((post.titleEs + ' ' + post.titleEn).toLowerCase().match(/[a-záéíóúñ]{4,}/g) || []).filter(w => !stop.has(w)));
    return allPosts
      .filter(p => p.id !== post.id && p.categoryEs === 'Guías y Trámites')
      .map(p => ({
        post: p,
        score: ((p.titleEs + ' ' + p.titleEn).toLowerCase().match(/[a-záéíóúñ]{4,}/g) || [])
          .filter(w => words.has(w) && !stop.has(w)).length
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(x => x.post);
  }, [allPosts, post]);

  // ─── Trending Posts ─────────────────────────────────────────────────
  const trendingPosts = useMemo(() => {
    if (!allPosts) return [];
    return [...allPosts].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);
  }, [allPosts]);

  return (
    <>
      {/* Barra de progreso de lectura */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 h-0.5 bg-gold z-50"
        style={{ width: '0%' }}
        role="progressbar"
        aria-valuenow={0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={lang === 'es' ? 'Progreso de lectura' : 'Reading progress'}
      />

      {/* Social Share — Fixed Left Rail (desktop) / Bottom Bar (mobile) */}
      <div className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 bg-[#0a0a0a]/80 backdrop-blur-sm border border-white/10 rounded-lg py-4 px-2.5 shadow-xl">
        <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-stone-500 [writing-mode:vertical-lr] mb-1">
          {lang === 'es' ? 'Compartir' : 'Share'}
        </span>
        <button onClick={() => handleShare('facebook')} className="p-2 bg-white/5 hover:bg-[#1877F2] rounded-full transition-all duration-200 cursor-pointer group" aria-label="Facebook">
          <Facebook className="w-4 h-4 text-stone-400 group-hover:text-white transition-colors" />
        </button>
        <button onClick={() => handleShare('twitter')} className="p-2 bg-white/5 hover:bg-[#000000] rounded-full transition-all duration-200 cursor-pointer group" aria-label="X (Twitter)">
          <Twitter className="w-4 h-4 text-stone-400 group-hover:text-white transition-colors" />
        </button>
        <button onClick={() => handleShare('whatsapp')} className="p-2 bg-white/5 hover:bg-[#25D366] rounded-full transition-all duration-200 cursor-pointer group" aria-label="WhatsApp">
          <svg className="w-4 h-4 text-stone-400 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </button>
        <button onClick={() => handleShare('linkedin')} className="p-2 bg-white/5 hover:bg-[#0A66C2] rounded-full transition-all duration-200 cursor-pointer group" aria-label="LinkedIn">
          <Linkedin className="w-4 h-4 text-stone-400 group-hover:text-white transition-colors" />
        </button>
        <button onClick={() => handleShare('copy')} className="p-2 bg-white/5 hover:bg-gold rounded-full transition-all duration-200 cursor-pointer group" aria-label={lang === 'es' ? 'Copiar enlace' : 'Copy link'}>
          <X className="w-4 h-4 text-stone-400 group-hover:text-black transition-colors" />
        </button>
      </div>

      {/* Social Share — Mobile Bottom Bar */}
      <div className="flex lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 justify-center gap-4">
        <button onClick={() => handleShare('facebook')} className="flex flex-col items-center gap-0.5 text-stone-400 hover:text-[#1877F2] transition-colors cursor-pointer">
          <Facebook className="w-5 h-5" /><span className="text-[8px] font-mono font-bold uppercase tracking-wider">FB</span>
        </button>
        <button onClick={() => handleShare('twitter')} className="flex flex-col items-center gap-0.5 text-stone-400 hover:text-white transition-colors cursor-pointer">
          <Twitter className="w-5 h-5" /><span className="text-[8px] font-mono font-bold uppercase tracking-wider">X</span>
        </button>
        <button onClick={() => handleShare('whatsapp')} className="flex flex-col items-center gap-0.5 text-stone-400 hover:text-[#25D366] transition-colors cursor-pointer">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          <span className="text-[8px] font-mono font-bold uppercase tracking-wider">WA</span>
        </button>
        <button onClick={() => handleShare('linkedin')} className="flex flex-col items-center gap-0.5 text-stone-400 hover:text-[#0A66C2] transition-colors cursor-pointer">
          <Linkedin className="w-5 h-5" /><span className="text-[8px] font-mono font-bold uppercase tracking-wider">IN</span>
        </button>
        <button onClick={() => handleShare('copy')} className="flex flex-col items-center gap-0.5 text-stone-400 hover:text-gold transition-colors cursor-pointer">
          <X className="w-5 h-5" /><span className="text-[8px] font-mono font-bold uppercase tracking-wider">{lang === 'es' ? 'URL' : 'URL'}</span>
        </button>
      </div>

    <article className="max-w-4xl mx-auto space-y-8 md:space-y-12 animate-fadeIn text-left pb-20 lg:pb-0">
      {/* Top action header */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 hover:border-gold/50 hover:bg-white/10 text-stone-300 hover:text-white rounded-sm text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-gold" />
          <span>{t.blogBackToList}</span>
        </button>

        <div className="relative">
          <button
            onClick={() => handleShare('copy')}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 hover:border-gold/50 hover:bg-white/10 text-stone-300 hover:text-white rounded-sm text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>{lang === 'es' ? 'Copiar enlace' : 'Copy link'}</span>
          </button>
          {copied && (
            <div className="absolute -bottom-8 left-0 bg-gold text-black text-[10px] font-mono px-2 py-1 rounded-sm shadow-lg animate-fade-in">
              {lang === 'es' ? '¡Enlace copiado!' : 'Link copied!'}
            </div>
          )}
        </div>
      </div>

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-mono text-stone-500" aria-label="Breadcrumb">
        <button onClick={onBack} className="hover:text-gold transition-colors flex items-center gap-1 cursor-pointer">
          <Home className="w-3 h-3" />
          <span>{lang === 'es' ? 'Inicio' : 'Home'}</span>
        </button>
        <ChevronRight className="w-3 h-3 text-stone-600" />
        <span className="text-stone-400">{lang === 'es' ? (post.categoryEs || 'Blog') : (post.categoryEn || 'Blog')}</span>
        <ChevronRight className="w-3 h-3 text-stone-600" />
        <span className="text-gold/60 truncate max-w-[200px]">{lang === 'es' ? post.titleEs : post.titleEn}</span>
      </nav>

      {/* Article Header */}
      <header className="space-y-6">
        <div className="flex items-center gap-4 text-xs font-mono text-gold/80">
          <span className="px-3 py-1 bg-gold/10 border border-gold/20 rounded">
            {lang === 'es' ? post.categoryEs : post.categoryEn}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {formatPostDate(post.date, lang === 'es' ? 'es-BO' : 'en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </span>
          <span className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            {lang === 'es' ? 'Por Freddy Ticona' : 'By Freddy Ticona'}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {dynamicReadTime}
          </span>
          {(post.views || 0) > 0 && (
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              {post.views} {lang === 'es' ? (post.views === 1 ? 'lectura' : 'lecturas') : (post.views === 1 ? 'read' : 'reads')}
            </span>
          )}
          {post.source && (
            <span className="flex items-center gap-1.5 text-gold/60">
              <span className="w-1 h-1 rounded-full bg-gold/40" />
              {lang === 'es' ? 'Fuente: ' : 'Source: '}
              {post.sourceUrl ? (
                <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold/80 underline underline-offset-2 transition-colors">
                  {post.source}
                </a>
              ) : post.source}
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
          {lang === 'es' ? post.titleEs : post.titleEn}
        </h1>

        <p className="text-lg text-stone-400 leading-relaxed font-light max-w-3xl">
          {lang === 'es' ? post.excerptEs : post.excerptEn}
        </p>

        {/* Featured Image */}
        <figure className="space-y-3">
          <div className="aspect-video rounded-sm overflow-hidden border border-white/5 relative bg-[#111]">
            <SizedImg
              src={post.imageUrl}
              alt={lang === 'es' ? post.titleEs : post.titleEn}
              className="absolute inset-0 w-full h-full object-cover object-center"
              loading="lazy"
              style={{ filter: 'brightness(0.92) contrast(1.05)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
          </div>
          <figcaption className="text-xs font-mono text-stone-500 text-right flex items-center justify-end gap-1.5">
            <Camera className="w-3 h-3 text-stone-600" />
            {post.imageCaption ? (
              post.imageCreditUrl ? (
                <a
                  href={post.imageCreditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-stone-700 underline-offset-2 hover:text-gold transition-colors"
                  title={lang === 'es' ? 'Ver la imagen en su fuente original' : 'View the image at its original source'}
                >
                  {lang === 'es' ? `Crédito: ${post.imageCaption}` : `Credit: ${post.imageCaption}`}
                </a>
              ) : (
                lang === 'es' ? `Crédito: ${post.imageCaption}` : `Credit: ${post.imageCaption}`
              )
            ) : (lang === 'es' ? 'Foto: Cortesía' : 'Photo: Courtesy')}
          </figcaption>
        </figure>
      </header>

      {/* Resumen en 3 puntos + puente a servicios */}
      {keyPoints.length > 0 && (
        <div className="bg-gold/[0.04] border border-gold/20 rounded-sm p-5 md:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gold" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gold">
              {lang === 'es' ? 'En 3 puntos' : 'In 3 points'}
            </span>
          </div>
          <ul className="space-y-2.5">
            {keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-stone-300 leading-relaxed">
                <span className="font-mono text-gold/70 text-xs mt-0.5 shrink-0">0{i + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-gold/15 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="/servicios"
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              {lang === 'es' ? 'Aplícalo a tu marca' : 'Apply it to your brand'}
            </a>
            <span className="text-[11px] text-stone-500">
              {lang === 'es'
                ? 'Desde Bs. 400 (reel) · Bs. 550 (cobertura fotográfica) · Bs. 850 (cápsula)'
                : 'From US$ 33 (reel) · US$ 46 (photo coverage) · US$ 71 (capsule)'}
            </span>
          </div>
        </div>
      )}

      {/* Tabla de Contenidos mejorada */}
      {tocItems.length >= 2 && (
        <div className="bg-white/[0.02] border border-white/5 rounded-sm p-5">
          <button
            onClick={() => setShowToc(!showToc)}
            className="flex items-center gap-2 w-full text-left"
          >
            <List className="w-4 h-4 text-gold" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold">
              {lang === 'es' ? 'Contenido del Artículo' : 'Article Contents'}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 text-stone-500 ml-auto transition-transform ${showToc ? 'rotate-180' : ''}`} />
          </button>
          {showToc && (
            <nav className="mt-3 space-y-1">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block text-xs font-mono transition-colors py-1.5 px-2 rounded ${
                    activeTocId === item.id
                      ? 'text-gold bg-gold/10 border border-gold/20'
                      : 'text-stone-400 hover:text-gold hover:bg-white/[0.03]'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(item.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.text}
                </a>
              ))}
            </nav>
          )}
        </div>
      )}

      {/* Ficha visual de respaldo para Guías y Trámites */}
      {post.categoryEs === 'Guías y Trámites' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-center gap-3 p-3.5 bg-white/[0.02] border border-white/10 rounded-sm">
            <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-gold font-bold">
                {lang === 'es' ? 'Fuentes oficiales' : 'Official sources'}
              </p>
              <p className="text-xs text-stone-300">
                {lang === 'es' ? 'Datos contrastados y vigentes' : 'Verified current requirements'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3.5 bg-white/[0.02] border border-white/10 rounded-sm">
            <BookOpen className="w-5 h-5 text-gold shrink-0" />
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-gold font-bold">
                {lang === 'es' ? 'Formato práctico' : 'Practical format'}
              </p>
              <p className="text-xs text-stone-300">
                {lang === 'es' ? 'Requisitos, costos y pasos' : 'Requirements, fees & steps'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3.5 bg-white/[0.02] border border-white/10 rounded-sm">
            <Calendar className="w-5 h-5 text-gold shrink-0" />
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-gold font-bold">
                {lang === 'es' ? 'Edición' : 'Edition'}
              </p>
              <p className="text-xs text-stone-300">
                {lang === 'es' ? `Actualizada ${post.date.slice(0, 4)}` : `Updated ${post.date.slice(0, 4)}`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Publicidad in-article: solo /blog y /guias con VITE_ENABLE_ADS=true */}
      {contentReady && <AdSlot slot="in-article" format="fluid" />}

      {/* Article Content */}
      {!contentReady ? (
        <div className="space-y-4 animate-pulse" role="status" aria-label={lang === 'es' ? 'Cargando artículo...' : 'Loading article...'}>
          <div className="skeleton h-6 w-2/3 rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-11/12 rounded" />
          <div className="skeleton h-4 w-10/12 rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-6 w-1/2 rounded mt-8" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-9/12 rounded" />
        </div>
      ) : contentError || !rawContent ? (
        <div className="bg-white/[0.02] border border-white/5 rounded-sm p-8 text-center space-y-2">
          <p className="text-stone-300 text-sm font-semibold">
            {lang === 'es' ? 'No se pudo cargar el contenido de este artículo.' : 'This article’s content could not be loaded.'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 mt-2 bg-gold/10 border border-gold/30 text-gold rounded-sm text-xs font-mono font-bold uppercase tracking-wider hover:bg-gold hover:text-black transition-colors"
          >
            {lang === 'es' ? 'Reintentar' : 'Retry'}
          </button>
        </div>
      ) : (
        <div
          className={`article-content leading-relaxed prose prose-invert max-w-none${post.categoryEs === 'Guías y Trámites' ? ' is-guide' : ''}`}
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      )}

      {/* Photo Gallery — imágenes adicionales del artículo */}
      {post.images && post.images.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-gold mb-4 flex items-center gap-2">
            <Camera className="w-4 h-4 text-gold" />
            <span>{lang === 'es' ? `Galería de fotos (${post.images.length})` : `Photo gallery (${post.images.length})`}</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {post.images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setActiveGalleryImage(img)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveGalleryImage(img); } }}
                role="button"
                tabIndex={0}
                aria-label={`${lang === 'es' ? post.titleEs : post.titleEn} - ${idx + 1}`}
                className="aspect-video rounded-sm overflow-hidden bg-[#050505] border border-white/5 hover:border-gold/40 transition-all duration-300 cursor-pointer group"
              >
                <SizedImg
                  src={img}
                  alt={`${lang === 'es' ? post.titleEs : post.titleEn} - ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tarjeta nativa de conversión — sin publicidad externa */}
      {contentReady && (
        <NativeConversionCard
          lang={lang}
          title={lang === 'es' ? post.titleEs : post.titleEn}
          category={lang === 'es' ? post.categoryEs : post.categoryEn}
          isGuide={post.categoryEs === 'Guías y Trámites'}
          slug={post.slug}
          onNavigate={onNavigate}
        />
      )}

      {/* Publicidad: solo /blog y /guias, solo si VITE_ENABLE_ADS=true (dormido por defecto) */}
      <AdSlot slot="after-article" />

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500 mr-1">
          {lang === 'es' ? 'Etiquetas:' : 'Tags:'}
        </span>
        {[lang === 'es' ? post.categoryEs : post.categoryEn, post.source].filter(Boolean).map((tag, i) => (
          <span key={i} className="px-2.5 py-1 bg-white/[0.03] border border-white/10 hover:border-gold/30 text-[10px] font-mono text-stone-400 hover:text-gold rounded-sm transition-colors cursor-default">
            {tag}
          </span>
        ))}
        {post.location && (
          <span className="px-2.5 py-1 bg-white/[0.03] border border-white/10 text-[10px] font-mono text-stone-400 rounded-sm">
            📍 {post.location}
          </span>
        )}
        {post.breaking && (
          <span className="px-2.5 py-1 bg-red-600/20 border border-red-500 text-[10px] font-mono text-red-400 rounded-sm">
            🔴 {lang === 'es' ? 'Última hora' : 'Breaking'}
          </span>
        )}
      </div>

      {/* Video Embed (if available) */}
      {post.videoUrl && (
        <div className="aspect-video rounded-sm overflow-hidden border border-white/5">
          <iframe
            src={`https://www.youtube.com/embed/${post.videoUrl}`}
            title={lang === 'es' ? post.titleEs : post.titleEn}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      {/* Comments Section */}
      {post.enableComments !== false && (
        <div className="border-t border-white/10 pt-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-gold" />
              {lang === 'es' ? 'Comentarios' : 'Comments'}
            </h3>
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 text-xs text-stone-400 hover:text-white transition-colors cursor-pointer"
            >
              {showComments ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              {showComments ? (lang === 'es' ? 'Ocultar' : 'Hide') : (lang === 'es' ? 'Mostrar' : 'Show')}
            </button>
          </div>

          {showComments && (
            <Suspense fallback={<div className="h-24 skeleton rounded-sm" aria-busy="true" />}>
              <CommentSystem postId={post.id} lang={lang} t={t} />
            </Suspense>
          )}
        </div>
      )}

      {/* Trending Section mejorada */}
      {trendingPosts.length > 0 && (
        <div className="border-t border-white/5 pt-8 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-gold" />
            {lang === 'es' ? 'Lo Más Leído' : 'Trending'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {trendingPosts.map((tp, i) => {
              const tpTitle = lang === 'es' ? tp.titleEs : tp.titleEn;
              return (
                <button
                  key={tp.id}
                  onClick={() => onNavigate?.(tp)}
                  className="group text-left bg-white/[0.02] border border-white/5 hover:border-gold/30 rounded-sm p-3 transition-all duration-200 cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-lg font-black text-stone-600 group-hover:text-gold font-display tabular-nums leading-none transition-colors">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <h4 className="text-xs font-semibold text-white leading-snug line-clamp-2 group-hover:text-gold transition-colors font-display">
                        {tpTitle}
                      </h4>
                      <span className="flex items-center gap-1 text-[9px] font-mono text-stone-500">
                        <Flame className="w-3 h-3 text-red-500/80" />
                        {tp.views || 0} {lang === 'es' ? ((tp.views || 0) === 1 ? 'lectura' : 'lecturas') : ((tp.views || 0) === 1 ? 'read' : 'reads')}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Guías relacionadas — distribuye autoridad interna entre trámites */}
      {relatedGuides.length > 0 && (
        <div className="border-t border-white/5 pt-8 space-y-5">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-gold" />
            <h3 className="text-lg font-bold text-white font-display">
              {lang === 'es' ? 'Guías relacionadas' : 'Related guides'}
            </h3>
          </div>
          <p className="text-xs text-stone-400">
            {lang === 'es'
              ? 'Otros trámites que podrían interesarte, explicados paso a paso.'
              : 'Other procedures you may need, explained step by step.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedGuides.map(g => (
              <a
                key={g.id}
                href={`/guias/${g.slug}`}
                onClick={(e) => { e.preventDefault(); onNavigate?.(g); }}
                className="group block text-left bg-white/[0.02] border border-white/10 hover:border-gold/40 rounded-sm p-4 transition-all duration-200 cursor-pointer"
              >
                <span className="block text-sm font-semibold text-white leading-snug group-hover:text-gold transition-colors font-display">
                  {lang === 'es' ? g.titleEs : g.titleEn}
                </span>
                <span className="mt-2 block text-[10px] font-mono uppercase tracking-widest text-stone-500 group-hover:text-gold transition-colors">
                  {lang === 'es' ? 'Leer guía →' : 'Read guide →'}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Artículos Relacionados mejorados */}
      {relatedPosts.length > 0 && (
        <div className="border-t border-white/5 pt-8 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-gold" />
            {lang === 'es' ? 'Artículos Relacionados' : 'Related Articles'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedPosts.map((rp) => {
              const rpTitle = lang === 'es' ? rp.titleEs : rp.titleEn;
              const rpExcerpt = lang === 'es' ? rp.excerptEs : rp.excerptEn;
              return (
                <button
                  key={rp.id}
                  onClick={() => onNavigate?.(rp)}
                  className="group text-left bg-white/[0.02] border border-white/5 hover:border-gold/30 rounded-sm overflow-hidden transition-all duration-200 cursor-pointer"
                >
                  <div className="aspect-video bg-[#111] relative overflow-hidden">
                    <SizedImg
                      src={rp.imageUrl}
                      alt={rpTitle}
                      className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3 space-y-1.5">
                    <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-gold bg-gold/10 border border-gold/20 px-1.5 py-0.5 rounded-sm">
                      {lang === 'es' ? rp.categoryEs : rp.categoryEn}
                    </span>
                    <h4 className="text-sm font-semibold text-white leading-tight line-clamp-2 group-hover:text-gold transition-colors font-display">
                      {rpTitle}
                    </h4>
                    <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed">
                      {rpExcerpt}
                    </p>
                    <div className="flex items-center gap-2 text-[9px] font-mono text-stone-500 pt-1">
                      <Calendar className="w-3 h-3" />
                      {formatPostDate(rp.date, 'es-ES', { month: 'short', day: 'numeric' })}
                      <Eye className="w-3 h-3" />
                      {rp.views || 0}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Autor */}
      <div className="flex flex-col sm:flex-row items-start gap-4 bg-white/[0.02] border border-white/5 rounded-sm p-5">
        <SizedImg
          src="/images/freddy_profile.webp"
          alt="Freddy Ticona Guzmán"
          width={64}
          height={64}
          loading="lazy"
          className="w-16 h-16 rounded-full object-cover border border-gold/30"
        />
        <div className="space-y-1.5">
          <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gold">
            {lang === 'es' ? 'Sobre el autor' : 'About the author'}
          </p>
          <p className="text-sm font-bold text-white font-display">Freddy Ticona Guzmán</p>
          <p className="text-xs text-stone-400 leading-relaxed max-w-xl">
            {lang === 'es'
              ? 'Camarógrafo y realizador audiovisual en La Paz, Bolivia. Más de 15 años en televisión, documentales y cobertura periodística. Premio Nacional Eduardo Abaroa 2017.'
              : 'Cameraman and filmmaker based in La Paz, Bolivia. More than 15 years in television, documentaries and press coverage. 2017 Eduardo Abaroa National Award.'}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href="/sobre-mi" className="text-[11px] font-mono uppercase tracking-widest text-stone-300 hover:text-gold transition-colors">
              {lang === 'es' ? 'Trayectoria' : 'Background'}
            </a>
            <a href="/portafolio" className="text-[11px] font-mono uppercase tracking-widest text-stone-300 hover:text-gold transition-colors">
              {lang === 'es' ? 'Portafolio' : 'Portfolio'}
            </a>
            <a href="/servicios" className="text-[11px] font-mono uppercase tracking-widest text-stone-300 hover:text-gold transition-colors">
              {lang === 'es' ? 'Servicios' : 'Services'}
            </a>
            <a href="/contacto" className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-gold hover:text-gold-hover transition-colors">
              <Mail className="w-3 h-3" />
              {lang === 'es' ? 'Contactar' : 'Contact'}
            </a>
            <span className="text-[10px] font-mono text-stone-500">
              {lang === 'es' ? 'Actualizado: ' : 'Updated: '}
              {formatPostDate(post.date, lang === 'es' ? 'es-BO' : 'en-US', {
                year: 'numeric', month: 'long', day: 'numeric'
              })}
            </span>
          </div>
        </div>
      </div>

      {/* CTA de conversión */}
      <div className="bg-[#0a0a0a] border border-gold/25 rounded-sm p-6 md:p-8 space-y-5">
        <div className="space-y-2">
          <span className="text-gold font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
            {lang === 'es' ? 'Producción audiovisual' : 'Video production'}
          </span>
          <h3 className="text-lg md:text-xl font-bold text-white font-display leading-snug">
            {lang === 'es'
              ? '¿Necesitas algo así para tu proyecto?'
              : 'Need something like this for your project?'}
          </h3>
          <p className="text-sm text-stone-400 leading-relaxed max-w-2xl">
            {lang === 'es'
              ? 'Grabación multicámara, edición, corrección de color y entrega final. Más de 15 años produciendo en La Paz, El Alto y todo Bolivia.'
              : 'Multi-camera filming, editing, color grading and final delivery. More than 15 years producing in La Paz, El Alto and all of Bolivia.'}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={`https://wa.me/${CONTACT_INFO.phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
              lang === 'es'
                ? `Hola Freddy, leí tu artículo sobre "${post.titleEs}" y quiero cotizar un proyecto audiovisual.`
                : `Hi Freddy, I read your article "${post.titleEn}" and I would like a quote for an audiovisual project.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => PortfolioEvents.whatsappClick()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1ebe5b] text-black font-bold rounded-sm text-xs uppercase tracking-widest transition-all duration-300"
          >
            <MessageSquare className="w-4 h-4" />
            {lang === 'es' ? 'Cotizar por WhatsApp' : 'Get a quote on WhatsApp'}
          </a>
          <button
            onClick={() => { window.location.href = '/servicios'; }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold hover:bg-gold-hover text-black font-bold rounded-sm text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
          >
            {lang === 'es' ? 'Ver servicios y precios' : 'See services and prices'}
          </button>
          <button
            onClick={() => { window.location.href = '/reservas'; }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 hover:border-gold/50 text-stone-300 hover:text-white rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
          >
            {lang === 'es' ? 'Reservar fecha' : 'Book a date'}
          </button>
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="bg-gradient-to-br from-gold/[0.04] to-transparent border border-gold/10 rounded-sm p-6 md:p-8 space-y-4">
        <div className="space-y-2">
          <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
            <Heart className="w-4 h-4 text-gold" />
            {lang === 'es' ? '¿Te gustó este artículo?' : 'Enjoyed this article?'}
          </h3>
          <p className="text-xs text-stone-400 leading-relaxed">
            {lang === 'es'
              ? 'Recibí notificaciones cuando publique nuevos artículos sobre producción audiovisual, documentales y técnicas de rodaje.'
              : 'Get notified when I publish new articles about audiovisual production, documentaries and filming techniques.'}
          </p>
        </div>
        <NewsletterSignup lang={lang} source={`articulo:${post.slug}`} />
      </div>

      {/* Bottom Back Button */}
      <div className="pt-8 text-center border-t border-white/5">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 hover:border-gold hover:bg-white/10 text-stone-300 hover:text-white rounded-sm text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-gold" />
          <span>{t.blogBackToList}</span>
        </button>
      </div>
    </article>

      {/* Botón Volver Arriba */}
      {showBackTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 w-10 h-10 bg-gold/90 hover:bg-gold text-black rounded-sm flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer"
          aria-label={lang === 'es' ? 'Volver arriba' : 'Back to top'}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Full-screen gallery image viewer */}
      {activeGalleryImage && (
        (() => {
          const currentIdx = post.images ? post.images.indexOf(activeGalleryImage) : -1;
          const showPrev = post.images && currentIdx > 0;
          const showNext = post.images && currentIdx < post.images.length - 1;
          return (
            <div
              className="fixed inset-0 z-[80] bg-[#050505]/95 flex items-center justify-center px-4 backdrop-blur-sm animate-fadeIn"
              onClick={() => setActiveGalleryImage(null)}
            >
              <button
                onClick={() => setActiveGalleryImage(null)}
                aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
                className="fixed top-4 right-4 p-2 rounded-sm bg-[#020202] hover:bg-white/5 border border-white/10 text-stone-400 hover:text-white transition-colors cursor-pointer z-10"
              >
                <X className="w-6 h-6" />
              </button>
              {showPrev && (
                <button
                  onClick={(e) => { e.stopPropagation(); setActiveGalleryImage(post.images![currentIdx - 1]); }}
                  aria-label={lang === 'es' ? 'Anterior' : 'Previous'}
                  className="fixed left-3 top-1/2 -translate-y-1/2 p-2 rounded-sm bg-[#020202]/80 hover:bg-white/5 border border-white/10 text-stone-400 hover:text-white transition-colors cursor-pointer z-10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}
              <SizedImg
                src={activeGalleryImage}
                alt={lang === 'es' ? 'Galería de imágenes' : 'Image gallery'}
                className="max-w-full max-h-[90vh] object-contain rounded-sm"
                onClick={(e) => e.stopPropagation()}
              />
              {showNext && (
                <button
                  onClick={(e) => { e.stopPropagation(); setActiveGalleryImage(post.images![currentIdx + 1]); }}
                  aria-label={lang === 'es' ? 'Siguiente' : 'Next'}
                  className="fixed right-3 top-1/2 -translate-y-1/2 p-2 rounded-sm bg-[#020202]/80 hover:bg-white/5 border border-white/10 text-stone-400 hover:text-white transition-colors cursor-pointer z-10"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
              {post.images && currentIdx >= 0 && (
                <span className="fixed bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#020202]/80 border border-white/10 text-[10px] font-mono text-stone-400 rounded-sm z-10">
                  {String(currentIdx + 1).padStart(2, '0')}/{String(post.images.length).padStart(2, '0')}
                </span>
              )}
            </div>
          );
        })()
      )}
    </>
  );
}