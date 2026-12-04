/**
 * @license SPDX-License-Identifier: Apache-2.0
 *
 * AppTramitesPage — Landing de lanzamiento de la App móvil "Radar Trámites Bolivia".
 * Móvil-primero: hero con propuesta de valor, grid de categorías, cómo funciona
 * y CTA de lista de espera / acceso anticipado.
 */
import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Phone,
  Shield,
  Truck,
  MapPin,
  FileText,
  GraduationCap,
  Building2,
  CreditCard,
} from 'lucide-react';
import { updateMetaTags } from '../lib/seo';

export default function AppTramitesPage() {
  const t = {
    title: 'Radar Trámites Bolivia — Nunca más pagues multas por olvidar una fecha',
    desc: 'Radar Trámites Bolivia te avisa cuando inicien o estén por cerrar plazos de SOAT, ITV, licencia de conducir, impuestos municipales, pasaportes, diploma de bachiller, convocatorias y trámites ministeriales. Únete al acceso anticipado.',
  };

  // SEO y canonical.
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
    setMeta('property', 'og:url', 'https://freddydev.net/app-tramites-bolivia');
    setMeta('name', 'twitter:title', t.title);
    setMeta('name', 'twitter:description', t.desc);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://freddydev.net/app-tramites-bolivia';
    return () => {};
  }, []);

  const [modalOpen, setModalOpen] = useState(false);

  // ─── Categorías de la App ────────────────────────────────────────────
  const categorias = [
    {
      icon: Truck,
      titulo: 'Vehículos y Transporte',
      items: ['SOAT (inicio/cierre)', 'ITV por placa', 'Impuestos RUAT', 'Vencimiento de licencia'],
    },
    {
      icon: Building2,
      titulo: 'Vivienda e Inmuebles',
      items: ['Impuestos municipales (La Paz, El Alto, SC, Cochabamba)', 'Catastro', 'Derechos Reales'],
    },
    {
      icon: FileText,
      titulo: 'Identidad, Certificados y Viajes',
      items: ['Cédula SEGIP', 'Pasaporte DIGEMIG', 'Permisos de viaje menores', 'Certificados SERECÍ / REJAP'],
    },
    {
      icon: GraduationCap,
      titulo: 'Educación, Diplomas y Ministerios',
      items: ['Diploma de bachiller', 'Título en provisión nacional', 'Apostilla Cancillería', 'Convocatorias oficiales'],
    },
    {
      icon: CreditCard,
      titulo: 'Impuestos y Negocios',
      items: ['SIAT / SIN (último dígito NIT)', 'Matrícula de comercio SEPREC'],
    },
  ];

  // ─── Cómo funciona ───────────────────────────────────────────────────
  const pasos = [
    {
      numero: '1',
      titulo: 'Elige tu perfil',
      desc: 'Vehículo, Vivienda, Viajes, Estudiante/Profesional o Negocio, y tu departamento.',
    },
    {
      numero: '2',
      titulo: 'Activa alertas',
      desc: 'Selecciona tus documentos personales: CI, licencia, SOAT, pasaporte, NIT.',
    },
    {
      numero: '3',
      titulo: 'Recibe notificaciones',
      desc: 'Te avisamos antes de que venzan plazos o descuentos, y cuando inicien trámites.',
    },
  ];

  const whatsappMsg = encodeURIComponent(
    'Hola Freddy, me interesa el acceso anticipado de la App Radar Trámites Bolivia. Quiero recibir alertas de vencimiento de mis trámites.'
  );

  return (
    <div className="min-h-screen bg-[#050505] text-stone-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-3">
            <a
              href="/guias"
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
            >
              <ChevronRight size={14} /> Volver a guías web
            </a>
            <span className="text-gold font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
              Radar Trámites Bolivia
            </span>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-sm border border-white/10 text-[11px] font-mono font-bold uppercase tracking-widest text-stone-300 hover:text-gold hover:border-gold/40 transition-colors"
            >
              <Phone className="w-3 h-3" />
              Lista de espera
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-12">
        {/* ─── HERO ─── */}
        <section className="bg-gold/[0.03] border border-gold/20 rounded-sm p-6 md:p-10 space-y-6 text-center">
          <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gold bg-gold/10 border border-gold/20 px-3 py-1 rounded-sm">
            <Bell className="w-3 h-3" />
            App móvil — Acceso anticipado
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-display leading-[1.1]">
            Radar Trámites Bolivia
          </h1>
          <p className="text-lg md:text-xl text-stone-400 leading-relaxed max-w-2xl mx-auto">
            Nunca más pagues multas por olvidar una fecha.
          </p>
          <p className="text-base md:text-lg text-stone-300 leading-relaxed max-w-2xl mx-auto mt-4">
            Recibe alertas en tu celular cuando inicien o estén por cerrar plazos de impuestos,
            SOAT, ITV, renovaciones de carnet y licencia, permisos de viaje, convocatorias de
            diplomas y trámites ministeriales en toda Bolivia.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1ebe5b] text-black font-bold rounded-sm text-base font-mono tracking-widest uppercase transition-colors"
            >
              <Phone className="w-5 h-5" />
              Únete a la lista de espera
            </button>
            <a
              href="/guias"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 hover:border-gold/50 text-stone-300 hover:text-white rounded-sm text-base font-mono tracking-widest uppercase transition-colors"
            >
              Explorar guías web →
            </a>
          </div>
        </section>

        {/* ─── CATEGORÍAS ─── */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white font-display">
              Qué cubre la App
            </h2>
            <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">
              5 categorías · Todo Bolivia
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categorias.map((cat, i) => (
              <div
                key={i}
                className="bg-white/[0.02] border border-white/5 rounded-sm p-5 hover:border-gold/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/20 flex items-center justify-center mb-4 group-hover:bg-gold group-hover:text-black transition-colors">
                  <cat.icon className="w-5 h-5 text-gold group-hover:text-black" />
                </div>
                <h3 className="text-lg font-bold text-white font-display mb-2">{cat.titulo}</h3>
                <ul className="text-xs text-stone-400 space-y-1.5 leading-relaxed">
                  {cat.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-1.5">
                      <span className="text-[8px] font-mono text-gold/60 shrink-0 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─── CÓMO FUNCIONA ─── */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-display text-center">
            Cómo funciona
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pasos.map((paso) => (
              <div key={paso.numero} className="bg-white/[0.02] border border-white/5 rounded-sm p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-gold text-black flex items-center justify-center mx-auto mb-4 font-bold font-mono text-lg">
                  {paso.numero}
                </div>
                <h3 className="text-lg font-bold text-white font-display mb-2">{paso.titulo}</h3>
                <p className="text-sm text-stone-400 leading-relaxed">{paso.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── DESCARGO LEGAL ─── */}
        <section className="bg-white/[0.01] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
          <h3 className="text-sm font-bold text-gold font-mono uppercase tracking-widest">
            Descargo legal
          </h3>
          <p className="text-[10px] text-stone-500 leading-relaxed">
            Radar Trámites Bolivia es una herramienta informativa independiente. No representa ni
            tiene afiliación con el Estado Plurinacional de Bolivia ni con sus instituciones
            (SEGIP, SERECÍ, DIGEMIG, SIN/SIAT, SEPREC, gobiernos municipales, etc.). Verifica
            siempre los requisitos, costos y vigencia en la fuente oficial antes de realizar
            cualquier trámite.
          </p>
        </section>
      </main>

      {/* ─── MODAL LISTA DE ESPERA ─── */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-w-md w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Bell className="w-5 h-5 text-gold" />
                Lista de espera — Acceso anticipado
              </h2>
              <button onClick={() => setModalOpen(false)} className="p-2 hover:bg-white/5 rounded-sm transition-colors cursor-pointer" aria-label="Cerrar">
                <span className="text-stone-400">✕</span>
              </button>
            </div>

            <p className="text-sm text-stone-400 mb-6">
              Déjanos tu correo o WhatsApp para ser de los primeros en probar la App de Radar
              Trámites Bolivia cuando esté disponible en Android e iOS.
            </p>

            <div className="space-y-4">
              <button
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] hover:bg-[#1ebe5b] text-black font-bold rounded-sm text-sm font-mono tracking-widest transition-colors"
                onClick={() => {
                  window.open(`https://wa.me/59162408420?text=${whatsappMsg}`, '_blank');
                  setModalOpen(false);
                }}
              >
                <Phone className="w-4 h-4" />
                Quiero acceso por WhatsApp
              </button>
              <button
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 border border-white/10 hover:border-gold/50 text-stone-300 hover:text-white rounded-sm text-sm font-mono tracking-widest transition-colors"
                onClick={() => {
                  // Placeholder: aquí iría el formulario de email cuando se conecte el backend
                  setModalOpen(false);
                  alert('Formulario de correo próximamente. Por ahora únete por WhatsApp.');
                }}
              >
                <MailAlt className="w-4 h-4" />
                Regístrate con correo
              </button>
            </div>

            <p className="mt-6 text-[9px] text-stone-500 text-center">
              Al registrarte aceptas recibir notificaciones sobre el lanzamiento de la App. Proyecto
              independiente, sin afiliación al Estado boliviano.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// Ícono de correo local para evitar dependencia extra de lucide.
function MailAlt({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`w-4 h-4 ${className ?? ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
