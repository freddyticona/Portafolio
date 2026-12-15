/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PortfolioEvents } from '../lib/analytics';
import SizedImg from './SizedImg';
import SpotlightCard from './SpotlightCard';
import {
  Camera,
  Video,
  Clapperboard,
  CheckCircle,
  CheckCircle2,
  Award,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Star,
  Calendar,
  TrendingUp,
  Scissors,
  MessageCircle,
  Radio,
  Briefcase,
  Heart,
  Wrench,
  Film,
  Newspaper,
  FileText
} from 'lucide-react';
import { SERVICES_PRICING, CONTACT_INFO, formatServicePrice } from '../config';
import { QuoteRequestContext } from '../types';

interface ServiceLandingProps {
  lang: 'es' | 'en';
  t: any;
  /** Navega al formulario de cotización. Si se pasa un contexto, el
   *  servicio y su precio viajan prellenados al formulario. */
  onContact: (context?: QuoteRequestContext) => void;
  onBooking: () => void;
}

export default function ServiceLanding({ lang, t, onContact, onBooking }: ServiceLandingProps) {
  const reduceMotion = useReducedMotion();
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\D/g, '');
  const quoteLink = (serviceName: string, price: number) =>
    `https://wa.me/${waNumber}?text=${encodeURIComponent(
      price === 0
        ? (lang === 'es'
            ? `Hola Freddy, quiero usar "${serviceName}" de forma gratuita.`
            : `Hi Freddy, I'd like to use "${serviceName}" for free.`)
        : (lang === 'es'
            ? `Hola Freddy, me interesa "${serviceName}" (Bs. ${price}). ¿Podemos coordinar?`
            : `Hi Freddy, I'm interested in "${serviceName}" (Bs. ${price}). Can we talk?`)
    )}`;

  // Iconos para los tipos de servicio
  const serviceIcons: Record<string, React.ElementType> = {
    'Camera': Camera,
    'Video': Video,
    'Scissors': Scissors,
    'Wrench': Wrench,
    'Film': Film,
    'Clapperboard': Clapperboard,
    'MessageCircle': MessageCircle,
    'Radio': Radio,
    'Briefcase': Briefcase,
    'Heart': Heart,
    'Newspaper': Newspaper,
    'FileText': FileText
  };

  const st = {
    title: lang === 'es' ? 'Servicios Profesionales' : 'Professional Services',
    subtitle: lang === 'es'
      ? 'Documentales, coberturas y videos en Bolivia para instituciones locales y productoras del exterior. Edición remota disponible.'
      : 'Documentaries, field production in Bolivia, and remote video editing for international producers, NGOs, and brands. Fixed rates.',
    whyChooseUs: lang === 'es' ? 'Por qué elegir mis servicios' : 'Why choose my services',
    reasons: [
      {
        icon: Award,
        titleEs: 'Premio Nacional Abaroa 2017',
        titleEn: 'National Abaroa Award 2017',
        descEs: 'Reconocimiento por excelencia en periodismo cultural',
        descEn: 'Recognized for excellence in cultural journalism'
      },
      {
        icon: Clock,
        titleEs: '15+ Años de Experiencia',
        titleEn: '15+ Years Experience',
        descEs: 'Trayectoria en Bolivia TV, Red Uno, RTP',
        descEn: 'Track record at Bolivia TV, Red Uno, RTP'
      },
      {
        icon: MapPin,
        titleEs: 'Cobertura Nacional',
        titleEn: 'National Coverage',
        descEs: 'Disponible en todo el departamento de La Paz',
        descEn: 'Available throughout La Paz department'
      },
      {
        icon: TrendingUp,
        titleEs: 'Cobertura 4K y Full HD',
        titleEn: '4K & Full HD Production',
        descEs: 'Flujo 4K y multicámara Full HD propio + audio inalámbrico Rode Wireless GO 3',
        descEn: 'In-house 4K & multi-cam Full HD setup + Rode Wireless GO 3 wireless audio'
      }
    ],
    processTitle: lang === 'es' ? 'Cómo trabajo' : 'How I work',
    processSteps: [
      { step: '1', titleEs: 'Consulta', titleEn: 'Consultation', descEs: 'Discutimos tu proyecto y objetivos', descEn: 'We discuss your project and goals' },
      { step: '2', titleEs: 'Planificación', titleEn: 'Planning', descEs: 'Definimos fechas, locaciones y estrategia', descEn: 'We define dates, locations and strategy' },
      { step: '3', titleEs: 'Producción', titleEn: 'Production', descEs: 'Rodaje en 4K o multicámara Full HD con audio limpio', descEn: '4K or multi-camera Full HD shooting with clean wireless audio' },
      { step: '4', titleEs: 'Entrega', titleEn: 'Delivery', descEs: 'Recibe tu video en los formatos que necesitas', descEn: 'Receive your video in the formats you need' }
    ],
    faq: {
      title: lang === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions',
      items: [
        {
          qEs: '¿Cuánto tiempo toma la entrega?',
          qEn: 'How long does delivery take?',
          aEs: 'El material finalizado se entrega en un plazo de 3 a 5 días hábiles posteriores a la conclusión de la grabación o recepción del material.',
          aEn: 'The finished material is delivered within 3 to 5 business days after the shooting is complete or the material is received.'
        },
        {
          qEs: '¿Viajas a otras ciudades?',
          qEn: 'Do you travel to other cities?',
          aEs: 'Sí, estoy disponible para todo Bolivia con costo adicional de viáticos.',
          aEn: 'Yes, available throughout Bolivia with additional travel expenses.'
        },
        {
          qEs: '¿Trabajas con clientes del exterior o de forma remota?',
          qEn: 'Do you work with international clients or remotely?',
          aEs: 'Sí. Realizo edición y posproducción remota para clientes de EE.UU., Europa y Latinoamérica (entrega vía Frame.io / Google Drive, reuniones por Zoom/Meet en GMT-4) y actúo como productor/camarógrafo local (fixer) en toda Bolivia. Acepto pagos internacionales vía Wise, Payoneer, PayPal o transferencia SWIFT, además de QR/transferencia local en Bolivia.',
          aEn: 'Yes. I handle remote video editing and post-production for clients in the US, Europe, and Latam (delivery via Frame.io / Google Drive, Zoom/Meet calls in GMT-4) and serve as a local cameraman/fixer across Bolivia. International payments accepted via Wise, Payoneer, PayPal, or SWIFT wire.'
        },
        {
          qEs: '¿Qué incluye el precio?',
          qEn: 'What does the price include?',
          aEs: 'Cada tarifa incluye preproducción, grabación en 4K o Full HD multicámara según el alcance, audio profesional inalámbrico con micrófono Rode Wireless GO 3, edición, corrección de color y entrega final en MP4 (H.264). Para producciones que exijan cámaras de cine específicas, gestiono renta local en La Paz.',
          aEn: 'Each rate includes pre-production, 4K or multi-camera Full HD shooting depending on scope, professional wireless audio with Rode Wireless GO 3, editing, color grading and final delivery in MP4 (H.264). For shoots requiring specific cinema cameras, I coordinate local rental in La Paz.'
        }
      ]
    }
  };

  // Casos reales del portafolio: la sección de pruebas va antes de los precios.
  // Destacados fijos por decisión del autor: documentales "Médicos en el Tipnis"
  // y la cobertura internacional en Rusia. Los videos institucionales de la
  // Alcaldía viven en /portafolio pero NO se destacan aquí.
  const cases = [
    {
      image: '/images/portfolio/documental-tipnis/GUIA_TIPNIS_EL_PLACER_DE_SERVIR.WEBP',
      titleEs: 'El placer de servir | Médicos en el Tipnis',
      titleEn: 'The Pleasure of Serving | Doctors in the TIPNIS',
      metaEs: 'Documental · Abya Yala Televisión · 2018',
      metaEn: 'Documentary · Abya Yala Television · 2018',
      resultEs: 'Primer documental de la serie: una semana siguiendo al médico Elvis Corini Luna por comunidades del Isiboro Sécure.',
      resultEn: 'First film in the series: one week following Dr. Elvis Corini Luna through Isiboro Sécure communities.'
    },
    {
      image: '/images/portfolio/world-atomic-week-2025/PORTADA_WORLD_ATOMIC_WEEK_2025.WEBP',
      titleEs: 'World Atomic Week 2025 — Foro Internacional de la Industria Nuclear (Moscú)',
      titleEn: 'World Atomic Week 2025 — International Nuclear Industry Forum (Moscow)',
      metaEs: 'Cobertura internacional · Bolivia TV · 2025',
      metaEn: 'International coverage · Bolivia TV · 2025',
      resultEs: 'Enviado especial en Moscú: cobertura del foro nuclear con reportaje publicado en video.',
      resultEn: 'Special envoy in Moscow: coverage of the nuclear forum with a published video report.'
    },
    {
      image: '/images/portfolio/documental-tipnis/GUIA_TIPNIS_ARTE_SALVAR_VIDAS.WEBP',
      titleEs: 'El arte de salvar vidas | Médicos en el Tipnis',
      titleEn: 'The Art of Saving Lives | Doctors in the TIPNIS',
      metaEs: 'Documental · Abya Yala Televisión · 2018',
      metaEn: 'Documentary · Abya Yala Television · 2018',
      resultEs: 'Segundo documental de la serie: una semana con el médico Max Choque entre selva, fauna y jornadas de atención.',
      resultEn: 'Second film in the series: one week with Dr. Max Choque among jungle, wildlife and days of medical care.'
    }
  ];

  const serviceGroups: Array<{ id: string; labelEs: string; labelEn: string; types: string[] }> = [
    { id: 'video', labelEs: 'Vídeo', labelEn: 'Video', types: ['video'] },
    { id: 'edicion', labelEs: 'Edición', labelEn: 'Editing', types: ['edicion'] },
    { id: 'fotografia', labelEs: 'Fotografía', labelEn: 'Photography', types: ['fotografia'] },
    { id: 'redes', labelEs: 'Redes sociales', labelEn: 'Social media', types: ['redes'] },
    { id: 'ia', labelEs: 'Herramientas con IA', labelEn: 'AI tools', types: ['ia'] },
    { id: 'planes', labelEs: 'Planes institucionales', labelEn: 'Institutional packages', types: ['plan'] }
  ];

  return (
    <div className="space-y-24 animate-fadeIn">
      {/* Hero Section */}
      <section className="text-center space-y-8 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-xs font-mono font-bold uppercase tracking-widest">
          <Star className="w-4 h-4" />
          {lang === 'es' ? 'Servicios Premium' : 'Premium Services'}
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight font-display">
          {st.title}
        </h1>

        <p className="text-xl text-stone-400 leading-relaxed max-w-2xl mx-auto">
          {st.subtitle}
        </p>

        <a
          href="/servicios/turismo"
          onClick={(e) => {
            e.preventDefault();
            window.history.pushState({}, '', '/servicios/turismo');
            window.dispatchEvent(new PopStateEvent('popstate'));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/40 text-gold hover:bg-gold/10 rounded-sm text-xs font-mono font-bold uppercase tracking-widest transition-colors"
        >
          {lang === 'es' ? 'Turistas y creadores de contenido' : 'Tourists and content creators'}
        </a>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={onBooking}
            className="px-8 py-4 bg-gold hover:bg-gold-hover active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-gold text-black font-bold rounded-sm text-sm font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer"
          >
            <Calendar className="w-4 h-4 inline mr-2" />
            {lang === 'es' ? 'Agendar' : 'Book Now'}
          </button>
          <button
            onClick={onContact}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-gold border border-white/10 text-white rounded-sm text-sm font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer"
          >
            <Mail className="w-4 h-4 inline mr-2" />
            {lang === 'es' ? 'Consultar' : 'Inquire'}
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12 font-display">
          {st.whyChooseUs}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {st.reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={idx}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/[0.02] border border-white/10 rounded-lg p-6 space-y-4 hover:border-gold/20 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">{lang === 'es' ? reason.titleEs : reason.titleEn}</h3>
                  <p className="text-sm text-stone-400">{lang === 'es' ? reason.descEs : reason.descEn}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Casos reales: prueba antes de los precios */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-gold">
            {lang === 'es' ? 'Trabajo real' : 'Real work'}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
            {lang === 'es' ? 'Casos que respaldan el servicio' : 'Work that backs the service'}
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto text-sm">
            {lang === 'es'
              ? 'Proyectos propios con fecha, cliente y resultado verificables. Sin imágenes de stock.'
              : 'Own projects with a date, client and verifiable result. No stock images.'}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((item) => (
            <a
              key={item.image}
              href="/portafolio"
              className="group bg-white/[0.02] border border-white/10 hover:border-gold/40 active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-gold rounded-lg overflow-hidden transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0b0b0b]">
                <SizedImg
                  src={item.image}
                  alt={lang === 'es' ? item.titleEs : item.titleEn}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2 flex-1 flex flex-col">
                <p className="text-xs font-mono uppercase tracking-widest text-gold">
                  {lang === 'es' ? item.metaEs : item.metaEn}
                </p>
                <h3 className="text-base font-bold text-white font-display">
                  {lang === 'es' ? item.titleEs : item.titleEn}
                </h3>
                <p className="text-xs text-stone-400 leading-relaxed flex-1">
                  {lang === 'es' ? item.resultEs : item.resultEn}
                </p>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-stone-400 group-hover:text-gold transition-colors">
                  {lang === 'es' ? 'Ver en portafolio' : 'View in portfolio'} →
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* División Clara de Servicios: Audiovisual & Fixer vs Desarrollo Web & IA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6" aria-labelledby="service-divisions-heading">
        <div className="text-center space-y-2">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-gold">
            {lang === 'es' ? 'Dos líneas especializadas' : 'Two specialized divisions'}
          </p>
          <h2 id="service-divisions-heading" className="text-2xl md:text-3xl font-bold text-white font-display">
            {lang === 'es' ? 'Producción Audiovisual y Soluciones Digitales con IA' : 'Audiovisual Production & Digital AI Solutions'}
          </h2>
          <p className="text-sm text-stone-400 max-w-2xl mx-auto">
            {lang === 'es'
              ? 'Servicios independientes del área editorial del blog y guías, estructurados según el tipo de proyecto que necesitas.'
              : 'Commercial services clearly separated from our editorial blog and guides, structured by project type.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* División 1: Audiovisual & Local Fixer Bolivia */}
          <div className="bg-white/[0.02] border border-gold/25 rounded-lg p-6 md:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-block px-2.5 py-1 bg-gold/10 border border-gold/30 rounded-sm text-[11px] font-mono font-bold uppercase tracking-widest text-gold">
                {lang === 'es' ? 'División 01 · En terreno y remoto' : 'Division 01 · Field & Remote'}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-white font-display">
                {lang === 'es' ? 'Producción Audiovisual & Local Fixer en Bolivia' : 'Audiovisual Production & Local Fixer in Bolivia'}
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                {lang === 'es'
                  ? 'Documentales, reportajes periodísticos, coberturas corporativas y soporte local (local fixer) en La Paz y toda Bolivia. Rodaje propio en 4K y Full HD multicámara, audio inalámbrico Rode Wireless GO 3 y postproducción broadcast (con renta local de cámaras cine bajo requerimiento).'
                  : 'Documentaries, broadcast journalism, corporate coverage, and local fixer support in La Paz and across Bolivia. In-house 4K and multi-camera Full HD capture, Rode Wireless GO 3 wireless audio, and full post-production (with local cinema gear rental on request).'}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-stone-400">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />{lang === 'es' ? 'Documentales y periodismo TV' : 'Documentaries & TV journalism'}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />{lang === 'es' ? 'Grabación 4K y Full HD multicámara' : '4K & multi-camera Full HD capture'}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />{lang === 'es' ? 'Audio inalámbrico Rode Wireless GO 3' : 'Rode Wireless GO 3 wireless audio'}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />{lang === 'es' ? 'Local Fixer para productoras extranjeras' : 'Local Fixer for foreign crews'}</li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#servicios-video"
                className="px-4 py-2.5 bg-gold hover:bg-gold-hover text-black font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors"
              >
                {lang === 'es' ? 'Ver tarifas audiovisuales' : 'View audiovisual rates'}
              </a>
              <a
                href={lang === 'en' ? '/en/fixer-bolivia' : '/fixer-bolivia'}
                onClick={(e) => {
                  e.preventDefault();
                  const target = lang === 'en' ? '/en/fixer-bolivia' : '/fixer-bolivia';
                  window.history.pushState({}, '', target);
                  window.dispatchEvent(new PopStateEvent('popstate'));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 border border-white/15 hover:border-gold/50 text-stone-200 hover:text-gold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors"
              >
                {lang === 'es' ? 'Local Fixer en Bolivia (USD)' : 'Local Fixer in Bolivia (USD)'}
              </a>
            </div>
          </div>

          {/* División 2: Desarrollo Web & IA */}
          <div className="bg-white/[0.02] border border-white/15 rounded-lg p-6 md:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-block px-2.5 py-1 bg-white/5 border border-white/15 rounded-sm text-[11px] font-mono font-bold uppercase tracking-widest text-stone-300">
                {lang === 'es' ? 'División 02 · Tecnología y automatización' : 'Division 02 · Tech & Automation'}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-white font-display">
                {lang === 'es' ? 'Desarrollo Web Moderno & Flujos con IA' : 'Modern Web Development & AI Workflows'}
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                {lang === 'es'
                  ? 'Aplicaciones web rápidas en React, TypeScript y Tailwind con SEO técnico, prerendering estático y optimización Core Web Vitals, además de herramientas creativas con IA para video, subtitulado y automatización editorial.'
                  : 'Fast web applications in React, TypeScript, and Tailwind with technical SEO, static prerendering, and Core Web Vitals optimization, plus AI creative pipelines for video, subtitling, and editorial automation.'}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-stone-400">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />{lang === 'es' ? 'Sitios React / TypeScript + SEO' : 'React / TypeScript + Technical SEO'}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />{lang === 'es' ? 'Optimización Core Web Vitals' : 'Core Web Vitals optimization'}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />{lang === 'es' ? 'Animaciones y assets con IA' : 'AI animations & visual assets'}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />{lang === 'es' ? 'Transcripción y pipelines IA locales' : 'Local AI transcription & pipelines'}</li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/portafolio#web-ia"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  window.history.pushState({}, '', '/portafolio#web-ia');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 bg-gold hover:bg-gold-hover text-black font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors"
              >
                {lang === 'es' ? 'Ver portafolio Web & IA' : 'View Web & AI portfolio'}
              </a>
              <a
                href="#servicios-ia"
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors"
              >
                {lang === 'es' ? 'Ver tarifas IA' : 'View AI rates'}
              </a>
              <button
                type="button"
                onClick={() => onContact({
                  serviceId: 'desarrollo-web-ia',
                  serviceName: lang === 'es' ? 'Desarrollo Web Moderno & Soluciones con IA' : 'Modern Web Development & AI Solutions',
                  price: 0,
                })}
                className="px-4 py-2.5 border border-white/15 hover:border-gold/50 text-stone-200 hover:text-gold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Cotizar proyecto web / IA' : 'Quote web / AI project'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
            {lang === 'es' ? 'Catálogo de Servicios' : 'Services Catalog'}
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            {lang === 'es'
              ? 'Precio cerrado por producto entregado. Elige el tipo de trabajo y compara tarifas sin sorpresas.'
              : 'Fixed price per delivered product. Pick the type of work and compare rates with no surprises.'}
          </p>
          <nav aria-label={lang === 'es' ? 'Tipos de servicio' : 'Service types'} className="flex flex-wrap justify-center gap-2 pt-2">
            {serviceGroups.map(group => (
              <a
                key={group.id}
                href={`#servicios-${group.id}`}
                className="px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-stone-400 hover:text-gold active:text-gold focus-visible:ring-2 focus-visible:ring-gold border border-white/10 hover:border-gold/40 rounded-sm transition-colors"
              >
                {lang === 'es' ? group.labelEs : group.labelEn}
              </a>
            ))}
          </nav>
        </div>

        {serviceGroups.map(group => {
          const items = SERVICES_PRICING
            .filter(service => group.types.includes(service.type))
            .sort((a, b) => a.basePrice - b.basePrice);
          if (!items.length) {
            return (
              <div key={group.id} id={`servicios-${group.id}`} className="scroll-mt-24 bg-white/[0.02] border border-white/10 rounded-lg p-6 text-center space-y-3">
                <h3 className="text-lg font-bold text-white font-display">
                  {lang === 'es' ? group.labelEs : group.labelEn}
                </h3>
                <p className="text-sm text-stone-400 max-w-xl mx-auto">
                  {lang === 'es'
                    ? 'Todavía no hay opciones publicadas en esta categoría. Puedo preparar una propuesta a medida.'
                    : 'There are no published options in this category yet. I can prepare a custom proposal.'}
                </p>
                <button
                  type="button"
                  onClick={() => onContact()}
                  className="px-6 py-2.5 bg-gold hover:bg-gold-hover active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-gold text-black font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-all cursor-pointer"
                >
                  {lang === 'es' ? 'Consultar disponibilidad' : 'Ask about availability'}
                </button>
              </div>
            );
          }
          return (
            <div key={group.id} id={`servicios-${group.id}`} className="space-y-5 scroll-mt-24">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <h3 className="text-lg font-bold text-white font-display">
                  {lang === 'es' ? group.labelEs : group.labelEn}
                </h3>
                <span className="text-xs font-mono text-stone-500">{items.length}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {items.map((service, idx) => {
            const Icon = serviceIcons[service.icon] || Camera;
            const isEs = lang === 'es';
            return (
              <motion.div
                key={service.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="h-full"
              >
                <SpotlightCard
                  surface="#020202"
                  borderColor="transparent"
                  spotlightColor="#D4AF37"
                  intensity={0.13}
                  shape="beam"
                  borderGlow={0.22}
                  proximity={45}
                  flare={false}
                  grain={0}
                  className={`h-full border ${(service as any).popular ? 'border-gold/50 ring-1 ring-gold/20' : 'border-white/10'} rounded-lg overflow-hidden hover:border-gold/30 transition-all duration-300 group relative`}
                >
                {(service as any).popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 bg-gold text-black text-xs font-bold uppercase rounded-sm">
                      {isEs ? 'Popular' : 'Popular'}
                    </span>
                  </div>
                )}
                <div className="p-8 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 bg-gold/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-8 h-8 text-gold" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gold">
                        {formatServicePrice(service.basePrice, service.currency, lang).primary}
                      </div>
                      {formatServicePrice(service.basePrice, service.currency, lang).secondary && (
                        <p className="text-xs font-mono text-stone-400 mt-0.5">
                          {formatServicePrice(service.basePrice, service.currency, lang).secondary}
                        </p>
                      )}
                      <p className="text-xs text-stone-500 mt-1">/ {service.duration}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {isEs ? service.nameEs : service.nameEn}
                    </h3>
                    <p className="text-stone-400 text-sm leading-relaxed">
                      {isEs ? service.descriptionEs : service.descriptionEn}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {(isEs ? service.featuresEs : service.featuresEn).slice(0, 4).map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-stone-300">
                        <CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-stone-800 space-y-2">
                    <a
                      href={`/servicios/${service.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover active:text-gold-hover transition-colors"
                    >
                      {isEs ? 'Ver detalles y precios' : 'View details and pricing'} →
                    </a>
                    <a
                      href={quoteLink(isEs ? service.nameEs : service.nameEn, service.basePrice)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        PortfolioEvents.whatsappClick();
                        PortfolioEvents.selectService(
                          isEs ? service.nameEs : service.nameEn,
                          service.basePrice
                        );
                      }}
                      className="w-full px-6 py-3 bg-[#25D366] hover:bg-[#1FB855] active:scale-[0.98] text-black font-bold rounded-sm transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" />
                      {service.basePrice === 0
                        ? (isEs ? 'Acceso gratis por WhatsApp' : 'Free access on WhatsApp')
                        : (isEs ? 'Cotizar por WhatsApp' : 'Quote on WhatsApp')}
                    </a>
                    {service.basePrice > 0 && <button
                      onClick={() => {
                        PortfolioEvents.selectService(
                          isEs ? service.nameEs : service.nameEn,
                          service.basePrice
                        );
                        onContact({
                          serviceId: service.id,
                          serviceName: isEs ? service.nameEs : service.nameEn,
                          price: service.basePrice
                        });
                      }}
                      className="w-full px-6 py-2 text-stone-400 hover:text-gold active:text-gold text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      {isEs ? 'Solicitar cotización formal' : 'Request a formal quote'}
                    </button>}
                  </div>
                </div>
                </SpotlightCard>
              </motion.div>
                );
                })}
              </div>
            </div>
          );
        })}

        {/* Service Contact Card */}
        <div className="mt-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-gold/10 via-[#020202] to-gold/5 border border-gold/30 rounded-xl p-8 md:p-12 text-center space-y-8 relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold/10 border border-gold/30 rounded-full text-gold text-xs font-mono font-bold uppercase tracking-widest">
                <MessageCircle className="w-3.5 h-3.5" />
                {lang === 'es' ? 'Solicita tu Cotización' : 'Request Your Quote'}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white font-display">
                {lang === 'es'
                  ? '¿Tienes un proyecto en mente?'
                  : 'Do you have a project in mind?'}
              </h3>
              <p className="text-stone-400 max-w-xl mx-auto text-sm leading-relaxed">
                {lang === 'es'
                  ? 'Cuéntame tu idea y te preparo una cotización personalizada sin compromiso. Respondo en menos de 24 horas.'
                  : 'Tell me your idea and I\'ll prepare a personalized quote with no commitment. I respond within 24 hours.'}
              </p>
            </div>

            {/* Contact options */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${CONTACT_INFO.phoneNumber.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(lang === 'es' ? 'Hola Freddy, me interesa cotizar un servicio audiovisual.' : 'Hi Freddy, I\'m interested in getting a quote for an audiovisual service.')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => PortfolioEvents.whatsappClick()}
                className="group flex flex-col items-center gap-3 p-6 bg-[#25D366]/5 hover:bg-[#25D366]/15 border border-[#25D366]/20 hover:border-[#25D366]/50 rounded-lg transition-all duration-300 hover:scale-105 active:scale-100 cursor-pointer"
              >
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
                  <svg className="w-6 h-6 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-white text-sm">WhatsApp</div>
                  <div className="text-xs text-stone-400 mt-0.5">{CONTACT_INFO.phoneNumber}</div>
                </div>
                <span className="text-[#25D366] text-xs font-mono font-bold uppercase tracking-wider group-hover:underline">
                  {lang === 'es' ? 'Escribir ahora →' : 'Message now →'}
                </span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(lang === 'es' ? 'Cotización de Servicio Audiovisual' : 'Audiovisual Service Quote')}`}
                onClick={() => PortfolioEvents.emailClick()}
                className="group flex flex-col items-center gap-3 p-6 bg-gold/5 hover:bg-gold/10 border border-gold/20 hover:border-gold/50 rounded-lg transition-all duration-300 hover:scale-105 active:scale-100 cursor-pointer"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Email</div>
                  <div className="text-xs text-stone-400 mt-0.5">{CONTACT_INFO.email}</div>
                </div>
                <span className="text-gold text-xs font-mono font-bold uppercase tracking-wider group-hover:underline">
                  {lang === 'es' ? 'Enviar correo →' : 'Send email →'}
                </span>
              </a>

              {/* Phone */}
              <a
                href={`tel:${CONTACT_INFO.phoneNumber.replace(/\s+/g, '')}`}
                onClick={() => PortfolioEvents.phoneClick()}
                className="group flex flex-col items-center gap-3 p-6 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-white/30 rounded-lg transition-all duration-300 hover:scale-105 active:scale-100 cursor-pointer"
              >
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Phone className="w-6 h-6 text-stone-300" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{lang === 'es' ? 'Llamada' : 'Phone Call'}</div>
                  <div className="text-xs text-stone-400 mt-0.5">{CONTACT_INFO.phoneNumber}</div>
                </div>
                <span className="text-stone-300 text-xs font-mono font-bold uppercase tracking-wider group-hover:underline">
                  {lang === 'es' ? 'Llamar ahora →' : 'Call now →'}
                </span>
              </a>
            </div>

            <div className="relative z-10 flex justify-center">
              <button
                type="button"
                onClick={() => onContact()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold-hover active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-gold text-black font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                {lang === 'es' ? 'Solicitar cotización por formulario' : 'Request a quote by form'}
              </button>
            </div>

            {/* Bottom note */}
            <p className="relative z-10 text-xs text-stone-500 font-mono">
              {lang === 'es'
                ? '⚡ Respuesta garantizada en menos de 24 horas — Sin compromisos, sin costos ocultos'
                : '⚡ Guaranteed response within 24 hours — No commitments, no hidden costs'}
            </p>
          </motion.div>
        </div>

      </section>

      {/* Process (estilo Azzle Tailwind) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-gold">
            {lang === 'es' ? 'Flujo Transparente' : 'Clear Workflow'}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
            {st.processTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {st.processSteps.map((step, idx) => (
            <div key={idx} className="bg-white/[0.02] border border-white/10 hover:border-gold/30 rounded-sm p-6 text-left space-y-3 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold">
                  0{step.step}
                </span>
                <span className="w-8 h-[1px] bg-gold/40" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-white font-display text-base">{lang === 'es' ? step.titleEs : step.titleEn}</h3>
              <p className="text-xs md:text-sm text-stone-400 leading-relaxed">{lang === 'es' ? step.descEs : step.descEn}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ (acordeón limpio estilo Azzle Tailwind) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-gold">
            {lang === 'es' ? 'Dudas Resueltas' : 'Quick Answers'}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
            {st.faq.title}
          </h2>
        </div>

        <div className="space-y-3">
          {st.faq.items.map((item, idx) => (
            <details
              key={idx}
              className="bg-white/[0.02] border border-white/10 open:border-gold/40 rounded-sm group transition-colors"
            >
              <summary className="px-6 py-4 cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-white hover:text-gold transition-colors">
                <span className="flex items-center gap-3 text-left text-sm md:text-base">
                  <span className="text-xs font-mono text-gold/80 shrink-0">0{idx + 1}</span>
                  <span>{lang === 'es' ? item.qEs : item.qEn}</span>
                </span>
                <ChevronRight className="w-4 h-4 text-gold shrink-0 transition-transform duration-200 group-open:rotate-90" aria-hidden="true" />
              </summary>
              <div className="px-6 pb-5 pt-1 pl-12 text-stone-300 text-sm leading-relaxed border-t border-white/5">
                {lang === 'es' ? item.aEs : item.aEn}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="text-center space-y-6 bg-gradient-to-r from-gold/10 via-gold/5 to-gold/10 border-y border-gold/20 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
          {lang === 'es' ? '¿Listo para comenzar tu proyecto?' : 'Ready to start your project?'}
        </h2>
        <p className="text-stone-400 max-w-xl mx-auto">
          {lang === 'es'
            ? 'Contáctame hoy para discutir cómo puedo ayudarte a capturar tu visión.'
            : 'Contact me today to discuss how I can help you capture your vision.'}
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={onBooking}
            className="px-8 py-4 bg-gold hover:bg-gold-hover active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-gold text-black font-bold rounded-sm text-sm font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer"
          >
            <Calendar className="w-4 h-4 inline mr-2" />
            {lang === 'es' ? 'Agendar Ahora' : 'Book Now'}
          </button>
          <a
            href="tel:+59162408420"
            onClick={() => PortfolioEvents.phoneClick()}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-gold border border-white/10 text-white rounded-sm text-sm font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            +591 62408420
          </a>
        </div>
      </section>
    </div>
  );
}
