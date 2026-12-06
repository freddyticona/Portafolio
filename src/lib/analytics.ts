/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Google Analytics 4 Integration
 *
 * Para usar:
 * 1. Reemplaza 'G-XXXXXXXXXX' con tu Measurement ID real de GA4
 * 2. Ve a https://analytics.google.com para obtener tu ID
 */

export const GA_MEASUREMENT_ID = 'G-XRW2HZHB69'; // Freddy Ticona Portafolio GA4

/** Clave única de consentimiento: 'granted' | 'denied'. */
export const CONSENT_STORAGE_KEY = 'cookie-consent';

export type ConsentStatus = 'granted' | 'denied';

/**
 * Consent Mode v2: todo denegado hasta que la persona acepte. Se declara
 * antes de insertar gtag.js para que ninguna etiqueta envíe hits antes.
 */
const CONSENT_DENIED = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
} as const;

let gaScriptLoaded = false;
let gaConfigured = false;

/** Lee la decisión guardada por el banner (o null si aún no decidió). */
export const getStoredConsent = (): ConsentStatus | null => {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
};

const ensureGtag = () => {
  if (typeof window === 'undefined') return null;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
  }
  return window.gtag;
};

/**
 * Define el estado por defecto denegado. Debe ejecutarse antes de cargar
 * gtag.js; initGA() lo hace antes de insertar el script.
 */
export const initConsentMode = () => {
  const gtag = ensureGtag();
  if (!gtag) return;
  gtag('consent', 'default', CONSENT_DENIED);
};

const configureGA = () => {
  const gtag = ensureGtag();
  if (!gtag || gaConfigured) return;
  gaConfigured = true;

  gtag('js', new Date());
  // La navegación es SPA (pushState). Desactivamos el page_view automático
  // de Enhanced Measurement: con él, cada vista interna se registraba con el
  // título de la home (134 vistas de la home con 4 usuarios en el informe del
  // 22/10 al 18/11) porque React actualiza el <title> después del pushState.
  // En su lugar enviamos un page_view manual con el título ya correcto.
  gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    page_location: window.location.href,
    page_path: window.location.pathname || '/',
    page_title: document.title
  });
};

const loadGAScript = () => {
  if (gaScriptLoaded || typeof document === 'undefined') return;
  // Mantiene GA4 apagado en desarrollo y en pruebas locales, aunque la
  // persona acepte cookies: solo se mide en el dominio real.
  if (import.meta.env.DEV) return;
  if (['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname)) return;
  gaScriptLoaded = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
  configureGA();
};

/**
 * Actualiza Consent Mode v2 y carga GA4 solo cuando hay consentimiento.
 * `preferences` permite conservar la elección granular del panel de cookies.
 */
export const setAnalyticsConsent = (
  granted: boolean,
  preferences?: { analytics?: boolean; marketing?: boolean }
) => {
  const gtag = ensureGtag();
  if (!gtag) return;

  const analytics = preferences?.analytics ?? granted;
  const marketing = preferences?.marketing ?? granted;

  gtag('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied'
  });

  if (granted) loadGAScript();
};

/**
 * Última combinación ruta+título enviada como page_view.
 * Evita duplicados cuando una navegación cambia de sección y de artículo.
 */
let lastPageViewKey = '';

/**
 * Inicializar Google Analytics 4
 */
export const initGA = () => {
  // Solo en producción
  if (import.meta.env.DEV) {
    console.log('[GA] Development mode - GA4 disabled');
    return;
  }

  // Las pruebas locales (vite preview / http.server) no deben contar como
  // visitas reales en GA4: contaminan el informe con rutas de desarrollo.
  if (typeof window !== 'undefined' && ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname)) {
    console.log('[GA] Localhost - GA4 disabled');
    return;
  }

  try {
    // Consent Mode v2: denegado por defecto y definido ANTES de gtag.js.
    initConsentMode();

    // Sin consentimiento no se descarga gtag.js ni se envía ningún hit.
    if (getStoredConsent() !== 'granted') {
      console.log('[GA] Consent not granted - GA4 not loaded');
      return;
    }

    // setAnalyticsConsent actualiza Consent Mode, configura GA4 y descarga
    // gtag.js (solo la primera vez). La vista de página NO se envía aquí:
    // la emite src/lib/seo.ts cuando el <title> de la ruta ya es correcto.
    setAnalyticsConsent(true);

    console.log('[GA] Google Analytics 4 inicializado');
  } catch (error) {
    console.error('[GA] Error inicializando GA4:', error);
  }
};

/**
 * Rastrear vista de página
 *
 * Deduplica por ruta+título: una navegación que cambia a la vez de sección y
 * de artículo no debe generar dos page_view.
 */
export const trackPageView = (path: string, title: string) => {
  if (import.meta.env.DEV) return;
  if (typeof window === 'undefined') return;

  // Consent Mode: sin analíticas aceptadas no se encola ningún page_view.
  if (getStoredConsent() !== 'granted') return;

  // Si gtag todavía no está listo (script en vuelo) no se marca la clave como
  // enviada: así el siguiente intento no se descarta por el dedupe.
  if (typeof (window as any).gtag !== 'function') return;

  const key = `${path}|${title}`;
  if (key === lastPageViewKey) return;
  lastPageViewKey = key;

  try {
    (window as any).gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
      page_location: window.location.href
    });
  } catch (error) {
    console.error('[GA] Error tracking page view:', error);
  }
};

/**
 * Rastrear eventos personalizados
 */
export const trackEvent = (
  eventName: string,
  parameters?: {
    [key: string]: string | number | boolean;
  }
) => {
  if (import.meta.env.DEV) {
    console.log('[GA] Event:', eventName, parameters);
    return;
  }

  // Consent Mode: sin consentimiento no se envían eventos.
  if (typeof window === 'undefined' || getStoredConsent() !== 'granted') return;

  // GA4 se desactiva en localhost (ver initGA): en ese caso window.gtag no
  // existe y llamarlo lanzaba "gtag is not a function" en la consola.
  if (typeof window.gtag !== 'function') return;

  try {
    window.gtag('event', eventName, parameters);
  } catch (error) {
    console.error('[GA] Error tracking event:', error);
  }
};

/**
 * Eventos específicos para el portafolio
 */
export const PortfolioEvents = {
  // Contacto
  contactFormSubmit: () => trackEvent('generate_lead', {
    form_name: 'Contact Form',
    category: 'Contact'
  }),

  whatsappClick: () => trackEvent('contact', {
    method: 'whatsapp',
    category: 'Contact'
  }),

  emailClick: () => trackEvent('contact', {
    method: 'email',
    category: 'Contact'
  }),

  phoneClick: () => trackEvent('contact', {
    method: 'phone',
    category: 'Contact'
  }),

  // Portafolio
  portfolioView: (projectTitle: string) => trackEvent('view_item', {
    item_name: projectTitle,
    category: 'Portfolio'
  }),

  portfolioFilter: (filter: string) => trackEvent('filter_portfolio', {
    filter_type: filter,
    category: 'Portfolio'
  }),

  // Blog
  blogPostView: (postTitle: string) => trackEvent('view_item', {
    item_name: postTitle,
    category: 'Blog'
  }),

  blogPostShare: (platform: string, postTitle: string) => trackEvent('share', {
    method: platform,
    content_type: 'blog_post',
    item_id: postTitle,
    category: 'Blog'
  }),

  // Suscripción al blog (lead Email)
  newsletterSubscribe: (source: string) => trackEvent('generate_lead', {
    form_name: 'Newsletter',
    category: 'Newsletter',
    label: source
  }),

  // Interest in a specific service (click on a service card CTA)
  selectService: (serviceName: string, price?: number) => trackEvent('select_service', {
    item_name: serviceName,
    ...(price ? { value: price, currency: 'BOB' } : {}),
    category: 'Services'
  }),

  // Reservas (wizard de /reservas)
  bookingStart: (serviceName: string) => trackEvent('booking_start', {
    item_name: serviceName,
    category: 'Booking'
  }),

  bookingComplete: (serviceName: string, date: string, time: string) => trackEvent('booking_complete', {
    item_name: serviceName,
    booking_date: date,
    booking_time: time,
    category: 'Booking'
  }),

  bookingWhatsapp: (serviceName: string) => trackEvent('contact', {
    method: 'whatsapp',
    category: 'Booking',
    label: serviceName
  }),

  // Demo de IA local (runonweb): solo interacción, nunca contenido de archivos
  localAIDemoOpen: () => trackEvent('local_ai_demo_open', {
    category: 'AI Demo'
  }),

  localAIDemoRun: (device: string) => trackEvent('local_ai_demo_run', {
    device,
    category: 'AI Demo'
  }),

  localAIDemoContact: () => trackEvent('contact', {
    method: 'whatsapp',
    category: 'AI Demo',
    label: 'ocr_local'
  }),

  // Depth of scroll on the current page (engagement signal)
  scrollDepth: (percent: number, pagePath: string) => trackEvent('scroll_depth', {
    percent,
    page_path: pagePath,
    category: 'Engagement'
  }),

  // Visit to the services page (top of the funnel)
  viewServices: () => trackEvent('view_services', {
    category: 'Services'
  }),

  // Tienda digital
  viewItem: (itemName: string, value?: number) => trackEvent('view_item', {
    item_name: itemName,
    ...(value ? { value, currency: 'BOB' } : {}),
    category: 'Store'
  }),

  beginCheckout: (itemName: string, value?: number) => trackEvent('begin_checkout', {
    item_name: itemName,
    ...(value ? { value, currency: 'BOB' } : {}),
    category: 'Store'
  }),

  // Descargas
  cvDownload: () => trackEvent('file_download', {
    file_name: 'CV_Freddy_Ticona',
    file_extension: 'PDF',
    category: 'Download'
  }),

  // Navegación
  navClick: (page: string) => trackEvent('navigation', {
    destination: page,
    category: 'Navigation'
  }),

  languageToggle: (lang: 'es' | 'en') => trackEvent('language_change', {
    language: lang,
    category: 'Settings'
  }),

  // Búsqueda
  searchQuery: (query: string) => trackEvent('search', {
    search_term: query,
    category: 'Search'
  }),

  // Mapa
  mapLocationClick: (location: string) => trackEvent('map_interaction', {
    location_name: location,
    category: 'Map'
  })
};

/**
 * Rastrear errores
 */
export const trackError = (error: Error, context?: string) => {
  trackEvent('exception', {
    description: error.message,
    fatal: false,
    context: context || 'unknown'
  });
};

/**
 * Types para TypeScript
 */
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}
