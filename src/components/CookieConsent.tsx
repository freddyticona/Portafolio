import React, { useState, useEffect } from 'react';
import { X, Shield, Cookie, Check } from 'lucide-react';
import {
  CONSENT_STORAGE_KEY,
  getStoredConsent,
  setAnalyticsConsent,
  trackPageView
} from '../lib/analytics';

interface CookieConsentProps {
  lang: 'es' | 'en';
}

interface ConsentPreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

const PREFERENCES_KEY = 'cookie-consent-preferences';
const LEGACY_KEY = 'freddydev-cookie-consent';

const defaultConsent: ConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  timestamp: ''
};

function parsePreferences(raw: string | null): ConsentPreferences | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      timestamp: typeof parsed.timestamp === 'string' ? parsed.timestamp : ''
    };
  } catch {
    return null;
  }
}

function readPreferences(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    return (
      parsePreferences(localStorage.getItem(PREFERENCES_KEY)) ??
      parsePreferences(localStorage.getItem(LEGACY_KEY))
    );
  } catch {
    return null;
  }
}

function persistConsent(preferences: ConsentPreferences) {
  const status = preferences.analytics || preferences.marketing ? 'granted' : 'denied';
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  } catch {
    // Sin localStorage (modo privado estricto) la elección dura la sesión.
  }
}

function applyConsent(preferences: ConsentPreferences) {
  setAnalyticsConsent(
    preferences.analytics || preferences.marketing,
    { analytics: preferences.analytics, marketing: preferences.marketing }
  );
}

export default function CookieConsent({ lang }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [customConsent, setCustomConsent] = useState<ConsentPreferences>({ ...defaultConsent });

  useEffect(() => {
    const preferences = readPreferences();
    if (preferences) {
      persistConsent(preferences);
      applyConsent(preferences);
      setVisible(false);
      return;
    }

    const status = getStoredConsent();
    if (status) {
      const granted = status === 'granted';
      const fromStatus: ConsentPreferences = {
        necessary: true,
        analytics: granted,
        marketing: granted,
        timestamp: ''
      };
      applyConsent(fromStatus);
      setVisible(false);
      return;
    }

    setVisible(true);
    // Consent Mode v2 arranca denegado hasta que la persona decida.
    applyConsent(defaultConsent);
  }, []);

  // Permite reabrir el modal de preferencias desde el Footer (requisito GDPR/CMP).
  useEffect(() => {
    const onOpenPreferences = () => {
      const stored = readPreferences();
      setCustomConsent(stored || { ...defaultConsent });
      setShowCustomize(true);
    };
    window.addEventListener('freddydev:open-cookie-preferences', onOpenPreferences);
    return () => window.removeEventListener('freddydev:open-cookie-preferences', onOpenPreferences);
  }, []);

  const saveConsent = (preferences: ConsentPreferences) => {
    const final: ConsentPreferences = {
      ...preferences,
      necessary: true,
      timestamp: new Date().toISOString()
    };
    persistConsent(final);
    applyConsent(final);
    setVisible(false);
    setShowCustomize(false);

    // La vista actual se cargó antes de decidir: se registra solo si aceptó.
    if (final.analytics || final.marketing) {
      trackPageView(window.location.pathname, document.title);
    }
  };

  const acceptAll = () => saveConsent({
    necessary: true,
    analytics: true,
    marketing: true,
    timestamp: ''
  });

  const rejectAll = () => saveConsent({ ...defaultConsent });

  const saveCustom = () => saveConsent(customConsent);

  const openCustomize = () => {
    const stored = readPreferences();
    setCustomConsent(stored || { ...defaultConsent });
    setShowCustomize(true);
  };

  if (!visible && !showCustomize) return null;

  const actionButtonClass =
    'flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[10px] font-mono font-bold uppercase tracking-widest rounded-sm border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black';

  return (
    <>
      {/* Main banner */}
      {visible && (
      <div
        role="region"
        aria-label={lang === 'es' ? 'Consentimiento de cookies' : 'Cookie consent'}
        className="fixed bottom-0 left-0 right-0 z-[60] bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/10 shadow-2xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3 max-w-3xl">
              <Cookie className="w-5 h-5 text-gold shrink-0 mt-0.5 hidden sm:block" />
              <div className="space-y-1.5">
                <p className="text-xs text-stone-300 leading-relaxed">
                  {lang === 'es' ? (
                    <>Usamos cookies propias y de terceros (Google Analytics) para mejorar tu experiencia y analizar el tráfico del sitio. Cumplimos con el <strong className="text-white">Reglamento General de Protección de Datos (GDPR)</strong> de la UE y la <strong className="text-white">Ley N° 164 de Protección de Datos Personales</strong> de Bolivia. No almacenamos información personal sensible.</>
                  ) : (
                    <>We use first and third-party cookies (Google Analytics) to improve your experience and analyze site traffic. We comply with the <strong className="text-white">EU General Data Protection Regulation (GDPR)</strong> and Bolivia's <strong className="text-white">Law N° 164 on Personal Data Protection</strong>. No sensitive personal data is stored.</>
                  )}
                </p>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono text-stone-400">
                  <a
                    href="/privacidad"
                    className="text-gold hover:text-gold/80 underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {lang === 'es' ? 'Política de privacidad' : 'Privacy policy'}
                  </a>
                  <span aria-hidden="true" className="text-stone-600">·</span>
                  <a
                    href="/cookies"
                    className="text-gold hover:text-gold/80 underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {lang === 'es' ? 'Política de cookies' : 'Cookie policy'}
                  </a>
                  <span aria-hidden="true" className="text-stone-600">·</span>
                  <button
                    type="button"
                    onClick={openCustomize}
                    className="text-stone-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {lang === 'es' ? 'Personalizar' : 'Customize'}
                  </button>
                </p>
              </div>
            </div>
            <div className="flex w-full sm:w-auto items-stretch gap-2 shrink-0">
              <button type="button" onClick={rejectAll} className={`${actionButtonClass} bg-white/10 text-white border-white/20 hover:bg-white/15 hover:border-white/30`}>
                {lang === 'es' ? 'Solo necesarias' : 'Necessary only'}
              </button>
              <button type="button" onClick={acceptAll} className={`${actionButtonClass} bg-gold text-black border-gold hover:bg-gold-hover hover:border-gold-hover shadow-lg shadow-gold/10`}>
                <Check className="w-3 h-3" />
                {lang === 'es' ? 'Aceptar todas' : 'Accept all'}
              </button>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Customize modal */}
      {showCustomize && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setShowCustomize(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-preferences-title"
            className="max-w-lg w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 id="cookie-preferences-title" className="text-sm font-bold text-white font-display flex items-center gap-2">
                <Shield className="w-4 h-4 text-gold" />
                {lang === 'es' ? 'Preferencias de Cookies' : 'Cookie Preferences'}
              </h2>
              <button onClick={() => setShowCustomize(false)} aria-label={lang === 'es' ? 'Cerrar' : 'Close'} className="p-1.5 hover:bg-white/5 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <X className="w-4 h-4 text-stone-400" />
              </button>
            </div>

            <div className="space-y-3 mb-6">
              {/* Necessary - always on */}
              <div className="flex items-center justify-between p-3 bg-white/[0.03] border border-white/5 rounded-sm">
                <div>
                  <p className="text-xs font-semibold text-white">{lang === 'es' ? 'Necesarias' : 'Necessary'}</p>
                  <p className="text-[10px] text-stone-500 mt-0.5">
                    {lang === 'es' ? 'Imprescindibles para el funcionamiento del sitio.' : 'Essential for site functionality.'}
                  </p>
                </div>
                <span className="text-[9px] font-mono text-stone-500 bg-white/5 px-2 py-0.5 rounded-sm uppercase tracking-wider">
                  {lang === 'es' ? 'Siempre activas' : 'Always active'}
                </span>
              </div>

              {/* Analytics */}
              <label className="flex items-center justify-between p-3 bg-white/[0.03] border border-white/5 rounded-sm hover:border-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-xs font-semibold text-white">{lang === 'es' ? 'Analíticas' : 'Analytics'}</p>
                  <p className="text-[10px] text-stone-500 mt-0.5">
                    {lang === 'es' ? 'Google Analytics: nos ayudan a medir el tráfico y mejorar.' : 'Google Analytics: help us measure traffic and improve.'}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={customConsent.analytics}
                  onChange={(e) => setCustomConsent(prev => ({ ...prev, analytics: e.target.checked }))}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 accent-gold cursor-pointer"
                />
              </label>

              {/* Marketing */}
              <label className="flex items-center justify-between p-3 bg-white/[0.03] border border-white/5 rounded-sm hover:border-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-xs font-semibold text-white">{lang === 'es' ? 'Marketing' : 'Marketing'}</p>
                  <p className="text-[10px] text-stone-500 mt-0.5">
                    {lang === 'es' ? 'Publicidad personalizada y redes sociales.' : 'Personalized ads and social media.'}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={customConsent.marketing}
                  onChange={(e) => setCustomConsent(prev => ({ ...prev, marketing: e.target.checked }))}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 accent-gold cursor-pointer"
                />
              </label>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button onClick={rejectAll}
                className="px-3.5 py-2 text-[10px] font-mono font-bold uppercase tracking-widest text-stone-400 hover:text-white border border-white/10 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                {lang === 'es' ? 'Rechazar todo' : 'Reject all'}
              </button>
              <button onClick={saveCustom}
                className="px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-widest bg-gold text-black hover:bg-gold-hover rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                <Check className="w-3 h-3 inline mr-1" />
                {lang === 'es' ? 'Guardar preferencias' : 'Save preferences'}
              </button>
            </div>

            <p className="text-[9px] text-stone-600 mt-4 text-center">
              {lang === 'es' ? 'Puedes cambiar tus preferencias en cualquier momento.' : 'You can change your preferences at any time.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
