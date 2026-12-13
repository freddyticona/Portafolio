/**
 * @license SPDX-License-Identifier: Apache-2.0
 *
 * TermsPage — Términos de Uso y descargo de responsabilidad pública.
 * Requisito editorial y técnico para Google AdSense.
 */
import React, { useEffect } from 'react';
import { FileText, Shield, ExternalLink, Mail, Phone } from 'lucide-react';
import { injectStructuredData } from '../lib/structuredData';

export default function TermsPage() {
  const t = {
    title: 'Términos de Uso y Descargo | FreddyDev.net',
    desc: 'Términos de uso de freddydev.net: las guías de trámites de Bolivia son informativas. freddydev.net no tiene afiliación ni representa a SEGIP, SERECÍ, Migración, Policía Boliviana ni SEPREC.',
  };

  useEffect(() => {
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
    setMeta('property', 'og:url', 'https://freddydev.net/terminos');
    setMeta('name', 'twitter:title', t.title);
    setMeta('name', 'twitter:description', t.desc);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://freddydev.net/terminos';
    injectStructuredData({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://freddydev.net/terminos#webpage',
      name: t.title,
      description: t.desc,
      url: 'https://freddydev.net/terminos',
      inLanguage: 'es-BO',
      isPartOf: { '@id': 'https://freddydev.net/#website' },
      about: { '@id': 'https://freddydev.net/#person' },
      dateModified: '2026-12-13',
    });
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
        <span className="text-gold/60 truncate">Términos de Uso</span>
      </nav>

      <header className="space-y-3">
        <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
          Legal
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
          Términos de Uso y Descargo de Responsabilidad
        </h1>
        <p className="text-sm text-stone-400 leading-relaxed font-light">
          Última actualización: diciembre de 2026. Al usar freddydev.net aceptas estos términos.
        </p>
      </header>

      <div className="space-y-6 text-sm text-stone-300 leading-relaxed">
        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold" />
            1. Aceptación de los términos
          </h2>
          <p>
            Al acceder y usar <strong className="text-white">freddydev.net</strong> (en adelante,
            «el Sitio») aceptas los presentes Términos de Uso. Si no estás de acuerdo, no uses el
            Sitio.
          </p>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <ExternalLink className="w-5 h-5 text-gold" />
            2. Naturaleza informativa del Sitio
          </h2>
          <p>
            El Sitio es un portafolio y blog independiente dedicado a la producción audiovisual,
            tutoriales de edición y guías de trámites de Bolivia. El contenido tiene fines
            exclusivamente informativos y educativos.
          </p>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <AlertIcon className="w-5 h-5 text-gold" />
            3. Descargo de responsabilidad — entidades estatales de Bolivia
          </h2>
          <p className="text-stone-300 leading-relaxed">
            <strong className="text-white">freddydev.net NO tiene afiliación ni representa a
            ninguna entidad estatal de Bolivia.</strong> En particular, no somos parte de ni
            hablamos en nombre de:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-white">SEGIP</strong> — Servicio General de Identificación Personal.</li>
            <li><strong className="text-white">SERECÍ</strong> — Servicio de Registro Civil.</li>
            <li><strong className="text-white">DIGEMIG / Migración</strong> — Dirección General de Migración.</li>
            <li><strong className="text-white">Policía Boliviana</strong>.</li>
            <li><strong className="text-white">SEPREC</strong> — Servicio de Registro de Comercio.</li>
            <li><strong className="text-white">SIN</strong> — Servicio de Impuestos Nacionales.</li>
            <li><strong className="text-white">Ministerio de Salud y Deportes</strong>.</li>
          </ul>
          <p>
            Las guías de trámites (licencia de conducir, cédula de identidad, pasaporte,
            certificado de matrimonio, carnet de vacunación, registro de empresa, etc.) se elaboran
            a partir de fuentes públicas y nuestra experiencia editorial. Pueden contener errores
            o desactualizarse. <strong className="text-white">Siempre verifica los requisitos,
            costos y vigencia en la página oficial de la institución correspondiente</strong>
            antes de realizar cualquier trámite.
          </p>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <FileText className="w-5 h-5 text-gold" />
            4. Limitación de responsabilidad
          </h2>
          <p>
            El Sitio y su titular no se hacen responsables por:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Daños o perjuicios derivados del uso o mala interpretación de las guías.</li>
            <li>Trámites rechazados, demorados o denegados por las entidades estatales.</li>
            <li>Cambios en requisitos, costos o plazos no reflejados a tiempo en el Sitio.</li>
            <li>Enlaces externos a sitios de terceros (incluidos portales oficiales), cuyos
              contenidos no controlamos.</li>
          </ul>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Mail className="w-5 h-5 text-gold" />
            5. Propiedad intelectual
          </h2>
          <p>
            Todo el contenido original del Sitio (textos, imágenes, diseño y código) es de
            propiedad de Freddy Ticona Guzmán o de sus respectivos titulares. Queda prohibida la
            reproducción total o parcial sin autorización escrita, salvo para uso personal y
            no comercial.
          </p>
        </section>

        <section className="bg-white/[0.02] border border-white/5 rounded-sm p-5 md:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Phone className="w-5 h-5 text-gold" />
            6. Contacto
          </h2>
          <p>
            Para consultas sobre estos términos, escribe a:
            <a href="mailto:freddyticona62@gmail.com" className="text-gold hover:underline">
              freddyticona62@gmail.com
            </a> o por WhatsApp al
            <a href="https://wa.me/59162408420" className="text-gold hover:underline">
              +591 62408420
            </a>.
          </p>
        </section>
      </div>

      <footer className="pt-8 border-t border-white/5 text-center text-xs text-stone-500">
        <p>
          FreddyDev.net — Términos de Uso y Descargo de Responsabilidad. Todos los derechos
          reservados.
        </p>
      </footer>
    </div>
  );
}

// Componente de ícono local para evitar dependencia de lucide en este archivo.
function AlertIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`w-5 h-5 ${className ?? ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 29h4l-2 5" />
      <path d="M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  );
}
