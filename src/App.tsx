/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * App.tsx — Componente raíz refactorizado
 *
 * Este archivo actúa como router/shell de la aplicación.
 * Cada página está en su propio archivo dentro de src/pages/
 * para facilitar el mantenimiento y el code splitting.
 *
 * Páginas:
 *  - src/pages/HomePage.tsx      → /
 *  - src/pages/AboutPage.tsx     → /sobre-mi
 *  - src/pages/PortfolioPage.tsx → /portafolio
 *  - src/pages/CVPage.tsx        → /cv
 *  - src/pages/BlogPages.tsx     → /blog
 *  - src/pages/OtherPages.tsx    → /contacto, /reservas, /servicios, /admin
 */

import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { PageId, BlogPost, PortfolioItem, QuoteRequestContext } from './types';
import { portfolioItems, translations } from './translations';
import { loadBlogPosts } from './data/loader';
import { EMPTY_FILTERS, type FilterState } from './components/PortfolioFilters';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { SERVICES_PRICING } from './config';
import { STORE_PRODUCTS } from './data/storeProducts';
import { updateMetaTags } from './lib/seo';
import { scrollToTop } from './lib/scroll';
import { PortfolioEvents } from './lib/analytics';
import { useGsapAnimations } from './hooks/useGsapAnimations';
import { useScrollTracking } from './hooks/useScrollTracking';
import { useDarkMode } from './hooks/useDarkMode';
import ScrollProgressBtn from './components/ScrollProgressBtn';

// Layout components — siempre cargados (críticos para el LCP)
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SkipLink from './components/SkipLink';
import ErrorBoundary from './components/ErrorBoundary';
import CookieConsent from './components/CookieConsent';
import PrivacyModal from './components/PrivacyModal';
import NotFoundPage from './pages/NotFoundPage';
import HomePage from './pages/HomePage';
import { UpdatePrompt, OnlineStatus } from './hooks/useServiceWorker';

// Páginas — lazy loaded para code splitting por ruta
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const CVPage = lazy(() => import('./pages/CVPage'));
const BlogPage = lazy(() => import('./pages/BlogPages').then(m => ({ default: m.BlogPage })));
const GuiasPage = lazy(() => import('./pages/GuiasPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));

const Eclipse2026Page = lazy(() => import('./pages/Eclipse2026Page'));

const ContactPage = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.ContactPage })));
const BookingPage = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.BookingPage })));
const ServicesPage = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.ServicesPage })));
const AdminPage = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.AdminPage })));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const StorePage = lazy(() => import('./pages/StorePages').then(m => ({ default: m.StorePage })));
const StoreProductPage = lazy(() => import('./pages/StorePages').then(m => ({ default: m.StoreProductPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const TourismServicePage = lazy(() => import('./pages/TourismServicePage'));
const TurismoBoliviaPage = lazy(() => import('./pages/TurismoBoliviaPage'));
const FixerBoliviaPage = lazy(() => import('./pages/FixerBoliviaPage'));

// Componentes flotantes globales - lazy loaded
const WhatsAppButton = lazy(() => import('./components/WhatsAppButton'));
const Chatbot = lazy(() => import('./components/Chatbot'));

// ─── Rutas ───────────────────────────────────────────────────────────────
// Lista de secciones que la SPA reconoce. Se usa para resolver la ruta al
// montar (evita el "flash" de la home cuando se entra directo a un artículo
// o a /servicios) y para validar el popstate.
const VALID_PAGES: PageId[] = [
  'inicio', 'sobre-mi', 'portafolio', 'cv',
  'blog', 'guias', 'galeria', 'contacto', 'reservas', 'servicios', 'fixer-bolivia', 'tienda', 'admin', 'privacidad', 'terminos',
  'eclipse-2026',
  'turismo',
  'turismo-bolivia',
];

/** El botón flotante de WhatsApp solo aparece en páginas comerciales. */
const WHATSAPP_PAGES: PageId[] = ['inicio', 'servicios', 'fixer-bolivia', 'portafolio', 'contacto'];

/** Resuelve la sección de la SPA a partir del pathname actual. */
function pageFromPath(pathname: string): PageId {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'en' && !parts[1]) return 'inicio';
  if (parts[0] === 'en' && parts[1] === 'tourism') return 'turismo';
  if (parts[0] === 'en' && parts[1] === 'services') return 'servicios';
  if (parts[0] === 'en' && parts[1] === 'fixer-bolivia') return 'fixer-bolivia';
  if (parts[0] === 'en' && parts[1] === 'bolivia-travel') return 'turismo-bolivia';
  if (parts[0] === 'fixer-bolivia') return 'fixer-bolivia';
  if (parts[0] === 'servicios' && parts[1] === 'turismo') return 'turismo';
  if (parts[0] === 'turismo-bolivia') return 'turismo-bolivia';
  const pageStr = parts[0] || 'inicio';
  if (pageStr === 'cookies') return 'privacidad';
  return VALID_PAGES.includes(pageStr as PageId) ? (pageStr as PageId) : 'inicio';
}

/**
 * ¿La ruta actual es el detalle de un artículo (/blog/slug, /guias/slug)?
 * En ese caso el detalle actualiza su propio <title>, canonical y JSON-LD:
 * si el shell lo hiciera, pondría el título de la sección y pisaría el del
 * artículo (y mediría una vista con el título equivocado).
 */
function isArticlePath(pathname: string = window.location.pathname): boolean {
  return /^\/(?:blog|guias|turismo-bolivia)\/[^/]+\/?$/.test(pathname) || /^\/en\/bolivia-travel\/[^/]+\/?$/.test(pathname);
}

/** El detalle de servicio pone su propio <title>, canonical y JSON-LD. */
function isServicePath(pathname: string = window.location.pathname): boolean {
  if (!/^\/servicios\/[^/]+\/?$/.test(pathname)) return false;
  const parts = pathname.split('/').filter(Boolean);
  return parts[1] !== 'turismo';
}

/** El detalle de producto gestiona su propio <title>, canonical y JSON-LD Product. */
function isStorePath(pathname: string = window.location.pathname): boolean {
  return /^\/tienda\/[^/]+\/?$/.test(pathname);
}

/** Los casos de estudio (/portafolio/:slug) y la landing Fixer gestionan su propio SEO. */
function isCaseStudyPath(pathname: string = window.location.pathname): boolean {
  return /^\/portafolio\/[^/]+\/?$/.test(pathname);
}

function isFixerPath(pathname: string = window.location.pathname): boolean {
  return /^\/(?:en\/)?fixer-bolivia\/?$/.test(pathname);
}

// ─── Skeleton loaders por tipo de página ─────────────────────────────────
function PageSkeleton({ variant = 'default' }: { variant?: 'default' | 'blog' | 'portfolio' }) {
  if (variant === 'portfolio') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-pulse" role="status" aria-label="Cargando portafolio...">
        <div className="flex gap-3"><div className="skeleton h-9 w-28 rounded" /><div className="skeleton h-9 w-28 rounded" /><div className="skeleton h-9 w-28 rounded" /></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="bg-white/[0.02] border border-white/5 rounded-sm overflow-hidden">
              <div className="skeleton aspect-video w-full" />
              <div className="p-5 space-y-3">
                <div className="skeleton h-3 w-24 rounded" />
                <div className="skeleton h-5 w-3/4 rounded" />
                <div className="skeleton h-3 w-full rounded" />
                <div className="flex gap-2"><div className="skeleton h-5 w-14 rounded" /><div className="skeleton h-5 w-14 rounded" /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (variant === 'blog') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-pulse" role="status" aria-label="Cargando artículos...">
        <div className="flex gap-3"><div className="skeleton h-9 w-28 rounded" /><div className="skeleton h-9 w-28 rounded" /></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white/[0.02] border border-white/5 rounded-sm overflow-hidden">
              <div className="skeleton aspect-video w-full" />
              <div className="p-5 space-y-3">
                <div className="skeleton h-3 w-32 rounded" />
                <div className="skeleton h-5 w-full rounded" />
                <div className="skeleton h-3 w-5/6 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center min-h-[50vh] animate-pulse" role="status" aria-label="Cargando...">
      <div className="space-y-4 w-full max-w-md px-8">
        <div className="skeleton h-6 w-3/4 rounded mx-auto" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-5/6 rounded" />
        <div className="skeleton h-4 w-2/3 rounded" />
      </div>
    </div>
  );
}

export default function App() {
  // ─── Estado global de la aplicación ─────────────────────────────────────
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? pageFromPath(window.location.pathname) : 'inicio'
  );
  const [lang, setLang] = useState<'es' | 'en'>(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname;
      if (p === '/en' || p === '/en/' || p.startsWith('/en/tourism') || p.startsWith('/en/services') || p.startsWith('/en/fixer-bolivia') || p.startsWith('/en/bolivia-travel')) return 'en';
      if (p === '/servicios/turismo' || p.startsWith('/servicios/turismo/')) return 'es';
      if (p.startsWith('/turismo-bolivia')) return 'es';
      const saved = localStorage.getItem('lang');
      return (saved === 'es' || saved === 'en') ? saved : 'es';
    }
    return 'es';
  });
  const [dimmed, setDimmed] = useState(false);
  const { isDark, setTheme } = useDarkMode();
  const handleToggleTheme = () => setTheme(isDark ? 'light' : 'dark');
  const [showPrivacy, setShowPrivacy] = useState(false);

  // Sub-navegación dentro de páginas
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);
  const [activeBlogPostId, setActiveBlogPostId] = useState<string | null>(null);
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);

  // Estado del showreel (se mantiene en App para preservarlo entre navegaciones)

  // Servicio preseleccionado que se traslada al formulario de cotización
  const [quoteRequest, setQuoteRequest] = useState<QuoteRequestContext | null>(null);
  const clearQuoteRequest = useCallback(() => setQuoteRequest(null), []);

  // Posts del blog — se cargan en un chunk aparte para no bloquear el primer render
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [postsReady, setPostsReady] = useState(false);
  const [postsError, setPostsError] = useState(false);

  // Filtros del portafolio — estado único compartido por panel y grilla
  const [portfolioFilters, setPortfolioFilters] = useState<FilterState>(EMPTY_FILTERS);

  // Firebase no se carga en inicio — solo en AdminPanel (lazy load)

  // Ref para el handler de popstate (evita stale closure)
  const blogPostsRef = useRef(blogPosts);
  blogPostsRef.current = blogPosts;

  // ─── Carga diferida del contenido editorial (solo cuando la ruta lo necesita) ──
  const needsBlogPosts =
    activePage === 'inicio' ||
    activePage === 'blog' ||
    activePage === 'guias' ||
    activePage === 'turismo-bolivia' ||
    activePage === 'eclipse-2026';

  useEffect(() => {
    if (!needsBlogPosts || postsReady) return;
    let alive = true;

    const load = async () => {
      try {
        const posts = await loadBlogPosts();
        if (!alive) return;
        setBlogPosts(posts);
      } catch (err) {
        console.error('No se pudo cargar la base de artículos', err);
        if (alive) setPostsError(true);
      }
      if (alive) setPostsReady(true);
    };

    // En la home diferimos ligeramente para priorizar LCP e interactividad del Hero
    if (activePage === 'inicio' && typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const idleId = (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number })
        .requestIdleCallback(() => { void load(); }, { timeout: 1500 });
      return () => {
        alive = false;
        (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(idleId);
      };
    }

    void load();

    return () => { alive = false; };
  }, [needsBlogPosts, postsReady, activePage]);

  // ─── Persistir idioma en localStorage y sincronizar URLs bilingües ────────
  const handleSetLang = (next: 'es' | 'en') => {
    setLang(next);
    localStorage.setItem('lang', next);
    if (typeof window === 'undefined') return;
    const p = window.location.pathname;
    const bilingualMap: Array<[string, string]> = [
      ['/', '/en'],
      ['/fixer-bolivia', '/en/fixer-bolivia'],
      ['/servicios', '/en/services'],
      ['/servicios/turismo', '/en/tourism'],
      ['/turismo-bolivia', '/en/bolivia-travel'],
    ];
    for (const [esPath, enPath] of bilingualMap) {
      if (next === 'en' && p === esPath) {
        window.history.pushState(null, '', enPath);
        return;
      }
      if (next === 'es' && (p === enPath || p === `${enPath}/`)) {
        window.history.pushState(null, '', esPath);
        return;
      }
    }
  };

  // ─── Sincronizar URL con estado en mount y popstate ───────────────────────
  useEffect(() => {
    const handlePopState = () => {
      const pathname = window.location.pathname;
      const parts = pathname.split('/').filter(Boolean);

      if (parts[0] === 'en' && !parts[1]) {
        setLang('en');
        setActivePage('inicio');
        setActiveCaseStudyId(null);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }
      if (parts[0] === 'en' && parts[1] === 'tourism') {
        setLang('en');
        setActivePage('turismo');
        setActiveCaseStudyId(null);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }
      if (parts[0] === 'en' && parts[1] === 'services') {
        setLang('en');
        setActivePage('servicios');
        setActiveCaseStudyId(null);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }
      if (parts[0] === 'en' && parts[1] === 'fixer-bolivia') {
        setLang('en');
        setActivePage('fixer-bolivia');
        setActiveCaseStudyId(null);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }
      if (parts[0] === 'fixer-bolivia') {
        setLang('es');
        setActivePage('fixer-bolivia');
        setActiveCaseStudyId(null);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }
      if (parts[0] === 'en' && parts[1] === 'bolivia-travel') {
        setLang('en');
        if (parts[2]) {
          const post = blogPostsRef.current.find(p => p.slug === parts[2] && p.categoryEs === 'Turismo en Bolivia');
          if (post) {
            setActivePage('turismo-bolivia');
            setActiveBlogPostId(post.id);
            setActiveCaseStudyId(null);
            setActiveServiceId(null);
            setActiveProductId(null);
            return;
          }
        }
        setActivePage('turismo-bolivia');
        setActiveBlogPostId(null);
        setActiveCaseStudyId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }
      if (parts[0] === 'servicios' && parts[1] === 'turismo') {
        setLang('es');
        setActivePage('turismo');
        setActiveCaseStudyId(null);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }
      if (parts[0] === 'turismo-bolivia') {
        if (parts[1]) {
          const post = blogPostsRef.current.find(p => p.slug === parts[1] && p.categoryEs === 'Turismo en Bolivia');
          if (post) {
            setActivePage('turismo-bolivia');
            setActiveBlogPostId(post.id);
            setActiveCaseStudyId(null);
            setActiveServiceId(null);
            setActiveProductId(null);
            return;
          }
        }
        setActivePage('turismo-bolivia');
        setActiveBlogPostId(null);
        setActiveCaseStudyId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }

      if (parts.length === 2 && parts[0] === 'tienda' && STORE_PRODUCTS.some(p => p.slug === parts[1])) {
        setActivePage('tienda');
        setActiveProductId(parts[1]);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveCaseStudyId(null);
        return;
      }

      if (parts.length === 2 && parts[0] === 'portafolio') {
        setActivePage('portafolio');
        setActiveCaseStudyId(parts[1]);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
        return;
      }

      if (parts.length === 2 && parts[0] === 'servicios' && SERVICES_PRICING.some(s => s.id === parts[1])) {
        setActivePage('servicios');
        setActiveServiceId(parts[1]);
        setActiveBlogPostId(null);
        setActiveCaseStudyId(null);
        return;
      }

      if (parts.length === 2 && (parts[0] === 'blog' || parts[0] === 'guias')) {
        const post = blogPostsRef.current.find(p => p.slug === parts[1]);
        if (post) {
          setActivePage(parts[0] as PageId);
          setActiveBlogPostId(post.id);
          setActiveCaseStudyId(null);
          return;
        }
      }

      const pageStr = parts[0] || 'inicio';
      if (VALID_PAGES.includes(pageStr as PageId)) {
        setActivePage(pageStr as PageId);
        setActiveCaseStudyId(null);
        setActiveBlogPostId(null);
        setActiveServiceId(null);
        setActiveProductId(null);
      }
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [postsReady]);

  // ─── Accesibilidad: sincronizar lang con el documento ────────────────────
  useEffect(() => {
    document.documentElement.lang = lang === 'es' ? 'es-BO' : 'en';
  }, [lang]);

  // ─── Fix Edge black screen al volver de otra pestaña ─────────────────────
  useEffect(() => {
    const handleVisibility = () => {
      if (!document.hidden) {
        // Forzar reflow para restaurar contexto GPU perdido
        document.body.style.transform = 'translateZ(0)';
        requestAnimationFrame(() => {
          document.body.style.transform = '';
        });
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // ─── SEO: actualizar meta tags en cada cambio de página/idioma ───────────
  useEffect(() => {
    // En el detalle de un artículo manda el componente de la página: él pone
    // el <title> del artículo, su canonical y su JSON-LD. Si el shell lo
    // actualizara aquí, sobreescribiría el título del artículo con el de la
    // sección y GA4 registraría la vista con el título incorrecto.
    if (isArticlePath() || isServicePath() || isStorePath() || isCaseStudyPath() || isFixerPath()) return;

    updateMetaTags(activePage, lang);
  }, [activePage, lang]);

  // ─── Medición: profundidad de lectura + visita a servicios ────────────────
  useScrollTracking(window.location.pathname || '/');
  useEffect(() => {
    if (activePage === 'servicios') PortfolioEvents.viewServices();
  }, [activePage]);

  // ─── Animaciones ligeras (scroll reveal, counters) ──────────────────────
  useGsapAnimations(activePage);

  // ─── Helpers de navegación ────────────────────────────────────────────────
  const t = translations[lang];

  const handleNavToTab = (pageId: PageId) => {
    setActivePage(pageId);
    const targetPath =
      pageId === 'inicio'
        ? (lang === 'en' && window.location.pathname.startsWith('/en') ? '/en' : '/')
        : pageId === 'fixer-bolivia'
          ? (lang === 'en' ? '/en/fixer-bolivia' : '/fixer-bolivia')
          : `/${pageId}`;
    window.history.pushState(null, '', targetPath);
    scrollToTop();
    setActiveCaseStudyId(null);
    setActiveBlogPostId(null);
    setActiveServiceId(null);
    setActiveProductId(null);
  };

  const primaryRoute = (post: BlogPost): PageId => {
    if (post.categoryEs === 'Guías y Trámites') return 'guias';
    if (post.categoryEs === 'Turismo en Bolivia') return 'turismo-bolivia' as PageId;
    return 'blog';
  };

  const handleArticleClick = (post: BlogPost, page?: PageId) => {
    const route = page || primaryRoute(post);
    setActivePage(route);
    setActiveBlogPostId(post.id);
    let url = `/${route}/${post.slug}`;
    if (route === 'turismo-bolivia') {
      url = lang === 'en' ? `/en/bolivia-travel/${post.slug}` : `/turismo-bolivia/${post.slug}`;
    }
    window.history.pushState(null, '', url);
    scrollToTop();
    setActiveCaseStudyId(null);
    setActiveServiceId(null);
    setActiveProductId(null);
  };

  // ─── Renderizar página activa con transiciones ────────────────────────────
  const renderPage = () => {
    const pageContent = (() => {
      switch (activePage) {
        case 'inicio':
          return (
            <HomePage
              lang={lang}
              t={t}
              blogPosts={blogPosts}
              portfolioItems={portfolioItems}
              handleNavToTab={handleNavToTab}
              handleArticleClick={handleArticleClick}
            />
          );
        case 'sobre-mi':
          return <AboutPage lang={lang} t={t} />;
        case 'portafolio':
          return (
            <PortfolioPage
              lang={lang}
              t={t}
              activeCaseStudyId={activeCaseStudyId}
              setActiveCaseStudyId={setActiveCaseStudyId}
              portfolioFilters={portfolioFilters}
              setPortfolioFilters={setPortfolioFilters}
              onContact={(context?: QuoteRequestContext) => {
                setQuoteRequest(context ?? null);
                handleNavToTab('contacto');
              }}
            />
          );
        case 'cv':
          return <CVPage lang={lang} t={t} />;
        case 'blog':
          return (
            <BlogPage
              lang={lang}
              t={t}
              blogPosts={blogPosts}
              activeBlogPostId={activeBlogPostId}
              setActiveBlogPostId={setActiveBlogPostId}
              handleArticleClick={handleArticleClick}
            />
          );
        case 'guias':
          return (
            <GuiasPage
              lang={lang}
              t={t}
              blogPosts={blogPosts}
              activeBlogPostId={activeBlogPostId}
              setActiveBlogPostId={setActiveBlogPostId}
              handleArticleClick={handleArticleClick}
            />
          );
        case 'galeria':
          return <GalleryPage lang={lang} t={t} />;
        case 'eclipse-2026':
          return (
            <Eclipse2026Page
              lang={lang}
              t={t}
              blogPosts={blogPosts}
              handleArticleClick={handleArticleClick}
              onBackToNews={() => handleNavToTab('blog')}
            />
          );
        case 'contacto':
          return (
            <ContactPage
              lang={lang}
              t={t}
              quoteRequest={quoteRequest}
              onQuoteConsumed={clearQuoteRequest}
            />
          );
        case 'reservas':
          return <BookingPage lang={lang} t={t} />;
        case 'fixer-bolivia':
          return (
            <FixerBoliviaPage
              lang={lang}
              onChangeLang={(nextLang) => {
                handleSetLang(nextLang);
                const target = nextLang === 'en' ? '/en/fixer-bolivia' : '/fixer-bolivia';
                if (window.location.pathname !== target) {
                  window.history.pushState({}, '', target);
                }
                scrollToTop();
              }}
              onContact={(context?: QuoteRequestContext) => {
                setQuoteRequest(context ?? null);
                handleNavToTab('contacto');
              }}
              onNavigatePortfolio={(caseStudyId?: string) => {
                if (caseStudyId) {
                  setActivePage('portafolio');
                  setActiveCaseStudyId(caseStudyId);
                  window.history.pushState(null, '', `/portafolio/${caseStudyId}`);
                  scrollToTop();
                } else {
                  handleNavToTab('portafolio');
                }
              }}
            />
          );
        case 'turismo':
          return (
            <TourismServicePage
              lang={lang}
              onChangeLang={(nextLang) => {
                setLang(nextLang);
                const target = nextLang === 'en' ? '/en/tourism' : '/servicios/turismo';
                if (window.location.pathname !== target) {
                  window.history.pushState({}, '', target);
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          );
        case 'turismo-bolivia':
          return (
            <TurismoBoliviaPage
              lang={lang}
              t={t}
              blogPosts={blogPosts}
              activeBlogPostId={activeBlogPostId}
              setActiveBlogPostId={setActiveBlogPostId}
              handleArticleClick={handleArticleClick}
            />
          );
        case 'servicios': {
          const activeService = activeServiceId
            ? SERVICES_PRICING.find(s => s.id === activeServiceId)
            : undefined;
          if (activeService) {
            return (
              <ServiceDetailPage
                service={activeService}
                services={SERVICES_PRICING}
                lang={lang}
                onBack={() => handleNavToTab('servicios')}
                onContact={(context) => {
                  setQuoteRequest({
                    serviceId: context.serviceId,
                    serviceName: context.serviceName,
                    price: context.price,
                  });
                  handleNavToTab('contacto');
                }}
              />
            );
          }
          return (
            <ServicesPage
              lang={lang}
              t={t}
              onContact={(context?: QuoteRequestContext) => {
                setQuoteRequest(context ?? null);
                handleNavToTab('contacto');
              }}
              onBooking={() => handleNavToTab('reservas')}
            />
          );
        }
        case 'tienda': {
          const activeProduct = activeProductId
            ? STORE_PRODUCTS.find(p => p.slug === activeProductId)
            : undefined;
          if (activeProduct) {
            return (
              <StoreProductPage
                product={activeProduct}
                lang={lang}
                onBack={() => handleNavToTab('tienda')}
              />
            );
          }
          return <StorePage lang={lang} />;
        }
        case 'privacidad':
          return <PrivacyPage />;
        case 'terminos':
          return <TermsPage />;
        case 'admin':
          return <AdminPage lang={lang} onBack={() => handleNavToTab('inicio')} />;
        default:
          return <NotFoundPage lang={lang} onHome={() => handleNavToTab('inicio')} />;
      }
    })();

    return (
      <div className="page-transition" key={activePage}>
        {pageContent}
      </div>
    );
  };

  const pageSkeleton = activePage === 'portafolio' ? 'portfolio' : (activePage === 'blog' || activePage === 'guias' ? 'blog' : 'default');

  return (
    <div className={`min-h-screen bg-[#050505] font-sans text-stone-300 selection:bg-gold selection:text-black flex flex-col justify-between transition-all duration-500 ${dimmed ? 'cinema-dim' : ''}`}>

      {/* Skip Link para accesibilidad */}
      <SkipLink lang={lang} />

      {/* Sticky Top Header / Navigation */}
        <Navbar
          activePage={activePage}
          handleNavToTab={handleNavToTab}
          lang={lang}
          setLang={handleSetLang}
          t={t}
          dimmed={dimmed}
          setDimmed={setDimmed}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />

      {/* Main Page Area */}
      <main id="main-content" className="flex-grow" tabIndex={-1}>
        <ErrorBoundary lang={lang}>
          <Suspense fallback={<PageSkeleton variant={pageSkeleton} />}>
            {postsError && (activePage === 'blog' || activePage === 'guias') ? (
              <section role="alert" className="mx-auto max-w-xl px-4 py-24 text-center">
                <h1 className="font-display text-2xl font-bold text-white">
                  {lang === 'es' ? 'No se pudieron cargar los artículos' : 'Posts could not be loaded'}
                </h1>
                <p className="mt-4 text-sm text-stone-400">
                  {lang === 'es'
                    ? 'Revisa tu conexión e inténtalo de nuevo.'
                    : 'Check your connection and try again.'}
                </p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-8 inline-flex items-center justify-center rounded-sm bg-gold px-3 py-2 text-sm font-semibold text-black transition-colors duration-300 hover:bg-gold-hover"
                >
                  {lang === 'es' ? 'Reintentar' : 'Retry'}
                </button>
              </section>
            ) : !postsReady && (activePage === 'blog' || activePage === 'guias') ? (
              <PageSkeleton variant="blog" />
            ) : (
              renderPage()
            )}
          </Suspense>
        </ErrorBoundary>
      </main>

      {/* Persistent Footer */}
      <Footer handleNavToTab={handleNavToTab} lang={lang} t={t} onOpenPrivacy={() => setShowPrivacy(true)} />

      {/* Componentes flotantes globales: máximo una burbuja de contacto a la vez para evitar saturación en móvil */}
      {WHATSAPP_PAGES.includes(activePage) ? (
        <Suspense fallback={null}>
          <WhatsAppButton lang={lang} />
        </Suspense>
      ) : (
        activePage !== 'blog' && activePage !== 'guias' && (
          <Suspense fallback={null}>
            <Chatbot lang={lang} t={t} onNavigate={handleNavToTab} />
          </Suspense>
        )
      )}

      {/* Botón discreto de progreso / volver arriba */}
      <ScrollProgressBtn lang={lang} />

      {/* PWA */}
      <OnlineStatus lang={lang} />
      <UpdatePrompt />

      {/* Vercel Analytics & Speed Insights */}
      <Analytics />
      <SpeedInsights />

      {/* Cookie Consent Banner (GDPR + Ley 164) */}
      <CookieConsent lang={lang} />

      {/* Privacy & Cookies Policy Modal */}
      {showPrivacy && (
        <PrivacyModal lang={lang} onClose={() => setShowPrivacy(false)} />
      )}

    </div>
  );
}
