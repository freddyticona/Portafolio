/**
 * @license SPDX-License-Identifier: Apache-2.0
 *
 * AppTramitesPage — MVP del Verificador de Trámites Bolivia (/app-tramites-bolivia).
 *
 * Arquitectura compartida para web y futura app móvil (PWA / React Native):
 * los datos viven en src/data/tramitesData.ts. El MVP es interactivo y
 * móvil-primero: buscador, filtro por institución, checklist de requisitos
 * con progreso guardado en localStorage, calculadora de presupuesto en Bs.,
 * enlace a la guía completa (retención de tráfico en /guias/* con AdSense) y
 * botón de acceso anticipado / instalación PWA.
 */
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Search,
  Filter,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Phone,
  Download,
  RefreshCw,
} from 'lucide-react';
import { updateMetaTags } from '../lib/seo';
import { TRAMITES, INSTITUCIONES, type TramiteItem } from '../data/tramitesData';

export default function AppTramitesPage() {
  // SEO y canonical para la ruta del MVP.
  const t = {
    title: 'Verificador de Trámites Bolivia — App Móvil (Acceso Anticipado)',
    desc: 'Verifica requisitos, calcula costos en Bs. y lleva el checklist de tus trámites de Bolivia en el móvil. Licencia, cédula, pasaporte, matrimonio, vacunación y empresa. Prueba el acceso anticipado.',
  };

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

  // ─── Estado ──────────────────────────────────────────────────────────
  const [searchTerm, setSearchTerm] = useState('');
  const [institutionFilter, setInstitutionFilter] = useState<'todos' | TramiteItem['institucion']>('todos');
  const [checkedReqs, setCheckedReqs] = useState<Record<string, boolean>>({});

  // Cargar checklist guardado en localStorage al montar (consulta offline).
  useEffect(() => {
    try {
      const raw = localStorage.getItem('tramites-bolivia:checked');
      if (raw) setCheckedReqs(JSON.parse(raw));
    } catch {}
  }, []);

  // Persistir cambios en localStorage.
  useEffect(() => {
    try {
      localStorage.setItem('tramites-bolivia:checked', JSON.stringify(checkedReqs));
    } catch {}
  }, [checkedReqs]);

  const toggleRequirement = useCallback((tramiteId: string, reqId: string) => {
    setCheckedReqs((prev) => ({
      ...prev,
      [`${tramiteId}:${reqId}`]: !prev[`${tramiteId}:${reqId}`],
    }));
  }, []);

  // ─── Datos filtrados ─────────────────────────────────────────────────
  const filteredTramites = useMemo(() => {
    return TRAMITES.filter((t) => {
      const matchSearch =
        t.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.institucion.toLowerCase().includes(searchTerm.toLowerCase());
      const matchInst = institutionFilter === 'todos' || t.institucion === institutionFilter;
      return matchSearch && matchInst;
    });
  }, [searchTerm, institutionFilter]);

  // ─── Cálculo de progreso y presupuesto por trámite ─────────────────
  const tramiteStats = useMemo(() => {
    return filteredTramites.map((t) => {
      const total = t.requisitos.length;
      let checked = 0;
      let subtotal = 0;
      t.requisitos.forEach((r) => {
        const key = `${t.id}:${r.id}`;
        if (checkedReqs[key]) {
          checked += 1;
          subtotal += r.costoBs;
        }
      });
      const progress = total === 0 ? 0 : Math.round((checked / total) * 100);
      return { tramite: t, checked, total, progress, subtotal };
    });
  }, [filteredTramites, checkedReqs]);

  const totalPresupuesto = tramiteStats.reduce((acc, s) => acc + s.subtotal, 0);
  const totalRequisitos = tramiteStats.reduce((acc, s) => acc + s.checked, 0);
  const totalRequisitosGlobales = tramiteStats.reduce((acc, s) => acc + s.total, 0);

  // ─── PWA install ─────────────────────────────────────────────────────
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [pwaSupported, setPwaSupported] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setPwaSupported(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const installPWA = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  // ─── Render ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#050505] text-stone-300">
      {/* Header móvil-primero */}
      <header className="sticky top-0 z-40 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-3">
            <a
              href="/guias"
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
            >
              <span>← Guías de trámites</span>
            </a>
            <span className="text-gold font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
              Verificador Bolivia
            </span>
            <button
              onClick={installPWA}
              disabled={!pwaSupported}
              className="flex items-center gap-2 px-3 py-1.5 rounded-sm border border-white/10 text-[11px] font-mono font-bold uppercase tracking-widest text-stone-300 hover:text-gold hover:border-gold/40 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-3 h-3" />
              {pwaSupported ? 'Instalar App' : 'App disponible pronto'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
        <header className="space-y-3">
          <span className="text-gold font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
            App Móvil · Acceso Anticipado
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
            Verificador de Trámites de Bolivia
          </h1>
          <p className="text-sm text-stone-400 leading-relaxed max-w-2xl">
            Requisitos, costos actualizados en Bs. y checklist interactivo para tus trámites en
            SEGIP, SERECÍ, DIGEMIG, Salud y SEPREC. Marca lo que ya tienes y calcula tu presupuesto.
          </p>
        </header>

        {/* Resumen de progreso */}
        <div className="bg-gold/[0.03] border border-gold/20 rounded-sm p-5 md:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono">
            <div className="space-y-1">
              <span className="text-stone-500 uppercase tracking-wider">Progreso</span>
              <span className="text-xl font-black text-white font-display">
                {totalRequisitosGlobales > 0
                  ? Math.round((totalRequisitos / totalRequisitosGlobales) * 100) + '%'
                  : '0%'}
              </span>
            </div>
            <div className="flex-1 space-y-1">
              <span className="text-stone-500 uppercase tracking-wider">Presupuesto estimado</span>
              <span className="text-xl font-black text-gold font-display">
                Bs. {totalPresupuesto}
              </span>
            </div>
            <button
              onClick={() => {
                setCheckedReqs({});
              }}
              className="px-4 py-2 rounded-sm border border-white/10 text-[11px] font-mono font-bold uppercase text-stone-400 hover:text-gold hover:border-gold/40 transition-colors"
            >
              Reiniciar checklist
            </button>
          </div>
          <div className="w-full bg-white/[0.03] rounded-sm h-2 overflow-hidden">
            <div
              className="bg-gold h-full rounded-sm transition-all duration-300"
              style={{
                width:
                  totalRequisitosGlobales > 0
                    ? `${(totalRequisitos / totalRequisitosGlobales) * 100}%`
                    : '0%',
              }}
            />
          </div>
        </div>

        {/* Buscador y filtros */}
        <div className="bg-white/[0.02] border border-white/5 rounded-sm p-4 md:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar trámite, institución o requisito…"
                className="w-full pl-9 pr-3 py-2.5 bg-black/60 border border-white/10 rounded-sm text-sm text-stone-200 placeholder-stone-500 focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <div className="md:col-span-4">
              <select
                value={institutionFilter}
                onChange={(e) =>
                  setInstitutionFilter(e.target.value as 'todos' | TramiteItem['institucion'])
                }
                className="w-full pl-3 pr-10 py-2.5 bg-black/60 border border-white/10 rounded-sm text-sm text-stone-200 focus:outline-none focus:border-gold transition-colors appearance-none"
              >
                <option value="todos">Todas las instituciones</option>
                {INSTITUCIONES.map((inst) => (
                  <option key={inst.value} value={inst.value}>
                    {inst.label}
                  </option>
                ))}
              </select>
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
            </div>
          </div>
        </div>

        {/* Lista de trámites */}
        <div className="space-y-4">
          {filteredTramites.length === 0 ? (
            <div className="text-center py-16 bg-white/[0.01] border border-white/5 rounded-sm space-y-3">
              <Filter className="w-10 h-10 text-stone-600 mx-auto" />
              <p className="text-stone-400 text-sm font-semibold">
                No se encontraron trámites con esos criterios.
              </p>
            </div>
          ) : (
            filteredTramites.map((tramite) => {
              const stats = tramiteStats.find((s) => s.tramite.id === tramite.id)!;
              return (
                <div
                  key={tramite.id}
                  className="bg-white/[0.02] border border-white/5 rounded-sm overflow-hidden transition-all hover:border-gold/40"
                >
                  <div className="p-4 md:p-5 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase text-gold bg-gold/10 border border-gold/20">
                            {tramite.institucion}
                          </span>
                          {tramite.vigenciaAnios && (
                            <span className="text-[10px] font-mono text-stone-500">
                              Vigencia: {tramite.vigenciaAnios} años
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-white font-display">{tramite.titulo}</h3>
                        <p className="text-sm text-stone-400">
                          {tramite.tiempoEstimado} · costo base Bs. {tramite.costoTotalBs}
                        </p>
                      </div>
                      <a
                        href={`/guias/${tramite.slugGuia}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-gold text-black text-[11px] font-mono font-bold uppercase rounded-sm hover:bg-gold-hover transition-colors"
                      >
                        <ChevronRight className="w-3 h-3" />
                        Leer guía completa
                      </a>
                    </div>

                    {/* Checklist de requisitos */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500">
                          Requisitos ({stats.checked}/{stats.total})
                        </span>
                        <span className="text-[10px] font-mono font-bold text-gold">
                          Bs. {stats.subtotal}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {tramite.requisitos.map((req) => {
                          const key = `${tramite.id}:${req.id}`;
                          const isChecked = !!checkedReqs[key];
                          return (
                            <label
                              key={req.id}
                              className={`flex items-start gap-2 p-2 rounded-sm border cursor-pointer transition-colors ${
                                isChecked
                                  ? 'bg-gold/10 border-gold/30'
                                  : 'bg-white/[0.02] border-white/10 hover:border-gold/50'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggleRequirement(tramite.id, req.id)}
                                className="w-4 h-4 rounded border-stone-600 text-gold focus:ring-0"
                              />
                              <div className="min-w-0 flex-1 space-y-0.5">
                                <span className="text-xs font-semibold text-white leading-tight">
                                  {req.nombre}
                                </span>
                                <span className="text-[9px] font-mono text-stone-500">
                                  {req.costoBs > 0 ? `Bs. ${req.costoBs}` : 'Gratis'} · {req.dondeObtener}
                                </span>
                                {req.nota && (
                                  <span className="text-[9px] font-mono text-stone-500 italic">
                                    {req.nota}
                                  </span>
                                )}
                              </div>
                              {isChecked && (
                                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Enlaces oficiales */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                      {tramite.enlacesOficiales.map((enlace, i) => (
                        <a
                          key={i}
                          href={enlace.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/[0.03] border border-white/10 rounded text-[10px] font-mono text-stone-400 hover:text-gold hover:border-gold/40 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {enlace.nombre}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* CTA acceso anticipado / PWA */}
        <div className="bg-gold/[0.05] border border-gold/30 rounded-sm p-6 md:p-8 space-y-5">
          <div className="space-y-3">
            <span className="text-gold font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
              Versión móvil nativa
            </span>
            <h3 className="text-xl font-bold text-white font-display">
              ¿Quieres llevar los trámites en el móvil?
            </h3>
            <p className="text-sm text-stone-400 leading-relaxed">
              Prueba el acceso anticipado de la App de Trámites de Bolivia: verificación offline de
              requisitos, recordatorios de vencimiento y notificaciones de cambios de costo.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={installPWA}
              disabled={!pwaSupported}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1ebe5b] text-black font-bold rounded-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              {pwaSupported ? 'Instalar App (PWA)' : 'Próximamente en tiendas'}
            </button>
            <a
              href="https://wa.me/59162408420?text=Hola Freddy, me interesa el acceso anticipado de la App de Trámites de Bolivia."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 hover:border-gold/50 text-stone-300 hover:text-white rounded-sm text-[11px] font-mono font-bold uppercase transition-colors"
            >
              <Phone className="w-4 h-4" />
              Únete por WhatsApp
            </a>
          </div>
          <p className="text-[10px] font-mono text-stone-500">
            Proyecto independiente. No representa a entidades estatales de Bolivia. Verifica siempre
            en la fuente oficial antes de tramitar.
          </p>
        </div>
      </main>
    </div>
  );
}
