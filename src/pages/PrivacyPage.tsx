/**
 * @license SPDX-License-Identifier: Apache-2.0
 *
 * PrivacyPage — Política de Privacidad y Cookies pública (ruta indexable).
 * Requisito editorial y técnico para Google AdSense y plataformas similares.
 */
import React from 'react';
import { useState } from 'react';
import { Shield, Mail, Phone, Clock, FileText, AlertTriangle } from 'lucide-react';
import { updateMetaTags } from '../lib/seo';
import { injectStructuredData, generateContactStructuredData } from '../lib/structuredData';

export default function PrivacyPage() {
  useState('es');

  // SEO y JSON-LD de ContactPage (página pública con autoría y contacto real).
  // El componente se monta sin lang porque la URL no tiene toggle de idioma;
  // usamos español por defecto.
  const t = {
    title: 'Política de Privacidad y Cookies | FreddyDev.net',
    desc: 'Política de privacidad de freddydev.net: cómo recopilamos, usamos y protegemos tus datos personales. Cumple GDPR y Ley N° 164 de Bolivia. Incluye cookies de terceros (Google Analytics y Google AdSense).',
  };

  // Inyectar meta tags y structured data una sola vez al montar.
  // No depende de useEffect con dependencias para evitar re-renders innecesarios;
  // se ejecuta en mount del componente de página.
  // eslint-disable-next-line react-hooks/rules-of-hooks
  React.useEffect(() => {
    document.title = t.title;
    const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = value;
    };
    setMeta('name', 'description', t.desc);
    setMeta('property', 'og:title', t.title);
    setMeta('property', 'og:description', t.desc);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', 'https://freddydev.net/privacidad');
    setMeta('name', 'twitter:title', t.title);
    setMeta('name', 'twitter:description', t.desc);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://freddydev.net/privacidad';
    injectStructuredData(generateContactStructuredData());
    return () => {
      document.getElementById('dynamic-structured-data')?.remove();
    };
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-10 animate-fadeIn">
      <nav className="flex items-center gap-2 text-xs font-mono text-stone-500" aria-label="Breadcrumb">
        <a
          href="/"
          className="hover:text-gold transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span>Inicio</span>
        </a>
        <span className="w-3 h-3 text-stone-600">/</span>
        <span className="text-gold/60 truncate">Política de Privacidad</span>
      </nav>

      <header className="space-y-3">
        <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
          Legal
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
          Política de Privacidad y Cookies
        </h1>
        <p className="text-sm text-stone-400 leading-relaxed font-light">
          Última actualización: diciembre de 2026. Esta política explica cómo
          freddydev.net recopila, usa y protege tus datos personales.
        </p>
      </header>

      <div className="space-y-6 text-sm text-stone-300 leading-relaxed">
        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold" />
            1. Responsable del tratamiento
          </h2>
          <p>
            <strong className="text-white">freddydev.net</strong> (en adelante, «el Sitio») es
            titularidad de <strong className="text-white">Freddy Ticona Guzmán</strong>,
            camarógrafo y realizador audiovisual con domicilio en La Paz, Bolivia.
            <br />
            <br />
            Correo: <a href="mailto:freddyticona62@gmail.com" className="text-gold hover:underline">freddyticona62@gmail.com</a> ·
            Teléfono/WhatsApp: <a href="https://wa.me/59162408420" className="text-gold hover:underline">+591 62408420</a>
          </p>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <FileText className="w-5 h-5 text-gold" />
            2. Datos que recopilamos
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-white">Datos de navegación:</strong> dirección IP, tipo de
              navegador, páginas visitadas, tiempo de sesión y dispositivo (vía Google Analytics).
            </li>
            <li>
              <strong className="text-white">Datos de contacto:</strong> nombre, correo electrónico
              y mensaje solo si completas el formulario de contacto.
            </li>
            <li>
              <strong className="text-white">Comentarios:</strong> nombre, correo electrónico y
              contenido del comentario en artículos del blog.
            </li>
            <li>
              <strong className="text-white">Cookies técnicas:</strong> necesarias para el
              funcionamiento del sitio (preferencias de idioma, consentimiento de cookies).
            </li>
            <li>
              <strong className="text-white">Cookies de terceros (analítica y publicidad):</strong>
              el Sitio mide tráfico con <strong className="text-white">Google Analytics</strong>.
              Además, el Sitio <strong className="text-white">podría mostrar publicidad mediante
              Google AdSense en el futuro</strong>, una vez que ese servicio se encuentre activo;
              en ese caso, terceras empresas podrían instalar cookies en tu navegador para
              personalizar anuncios y medir su rendimiento, y podrás desactivarlas desde el
              banner de cookies o la configuración de tu navegador.
            </li>
          </ul>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Clock className="w-5 h-5 text-gold" />
            3. Base legal del tratamiento
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-white">Consentimiento explícito:</strong> cookies analíticas
              y de marketing (GDPR Art. 6.1.a).
            </li>
            <li>
              <strong className="text-white">Interés legítimo:</strong> cookies técnicas necesarias
              para el funcionamiento del sitio (GDPR Art. 6.1.f).
            </li>
            <li>
              <strong className="text-white">Relación contractual:</strong> datos de contacto para
              responder a consultas (Ley N° 164 de Bolivia, Art. 14).
            </li>
          </ul>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-gold" />
            4. Uso de Google AdSense y Google Analytics
          </h2>
          <p>
            Este sitio <strong className="text-white">prevé el uso de Google AdSense</strong> como
            plataforma de publicidad para futuras implementaciones. Cuando el servicio se
            active, Google —como proveedor externo— podrá utilizar cookies para publicar
            anuncios en este sitio, incluidos anuncios basados en visitas anteriores a este y
            otros sitios de Internet. Puedes obtener más información sobre cómo Google utiliza
            los datos en la{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold/80 underline"
            >
              política publicitaria de Google
            </a>{' '}
            y desactivar la publicidad personalizada desde la configuración de anuncios de tu
            cuenta de Google o del banner de cookies de este sitio.
          </p>
          <p>
            Asimismo usamos <strong className="text-white">Google Analytics</strong> para
            entender cómo interactúan los visitantes con el sitio. Google Analytics recopila
            información de forma anónima y genera informes de tendencias del sitio sin
            identificar a usuarios individuales.
          </p>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Mail className="w-5 h-5 text-gold" />
            5. Tus derechos
          </h2>
          <p>Según el GDPR y la Ley N° 164 de Bolivia, tienes derecho a:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Acceder a tus datos personales almacenados.</li>
            <li>Rectificar datos inexactos o incompletos.</li>
            <li>Suprimir tus datos («derecho al olvido»).</li>
            <li>Limitar el tratamiento de tus datos.</li>
            <li>Portabilidad de tus datos a otro responsable.</li>
            <li>Oponerte al tratamiento con fines de marketing.</li>
            <li>Retirar el consentimiento en cualquier momento.</li>
          </ul>
          <p>
            Para ejercer estos derechos, contáctanos a:
            <a href="mailto:freddyticona62@gmail.com" className="text-gold hover:underline">
              freddyticona62@gmail.com
            </a>
          </p>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Phone className="w-5 h-5 text-gold" />
            6. Contacto y correo comercial
          </h2>
          <p>
            Atendemos de lunes a viernes de 09:00 a 19:00 y sábados de 09:00 a 14:00 (GMT-4).
            Puedes escribirnos por WhatsApp, correo electrónico o el formulario de contacto del
            Sitio.
          </p>
        </section>
      </div>

      <footer className="pt-8 border-t border-white/5 text-center text-xs text-stone-500">
        <p>
          FreddyDev.net — Política de Privacidad y Cookies. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
}
