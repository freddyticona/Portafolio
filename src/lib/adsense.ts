/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Gestión centralizada de Google AdSense.
 *
 * Soporta VITE_ADSENSE_CLIENT_ID (preferida) y VITE_ADSENSE_ID (retrocompatibilidad).
 * El script de verificación global se inyecta en <head> en build time (vite.config.ts)
 * cuando la variable de entorno está definida; este helper sirve de respaldo en runtime
 * y centraliza las comprobaciones de AdSlot.
 */

export function getAdSenseClientId(): string {
  const clientId = (
    import.meta.env.VITE_ADSENSE_CLIENT_ID ||
    import.meta.env.VITE_ADSENSE_ID ||
    ''
  ).trim();
  return clientId;
}

export function isAdsEnabled(): boolean {
  return import.meta.env.VITE_ENABLE_ADS === 'true';
}

export function ensureAdSenseScript(clientId: string): Promise<void> {
  if (typeof document === 'undefined' || !clientId) return Promise.resolve();

  const existing = document.querySelector<HTMLScriptElement>(
    'script[data-adsense-loader="true"], script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
  );
  if (existing) return Promise.resolve();

  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
    script.crossOrigin = 'anonymous';
    script.dataset.adsenseLoader = 'true';
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });
}
