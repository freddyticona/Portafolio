/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * FixerBoliviaPage — Landing bilingüe (/fixer-bolivia y /en/fixer-bolivia)
 * orientada a productoras extranjeras, documentales, agencias de prensa y ONGs
 * que necesitan local fixer, cobertura 4K/Full HD y logística en Bolivia.
 */

import React, { useEffect, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Compass,
  Cpu,
  Download,
  FileCheck2,
  Globe,
  Loader2,
  MapPin,
  MessageCircle,
  Mountain,
  ShieldCheck,
  Trees,
  ArrowUpRight,
  Mail,
} from 'lucide-react';
import { CONTACT_INFO } from '../config';
import { PortfolioEvents } from '../lib/analytics';
import { fitTitle, fitDescription } from '../lib/seo';
import { injectStructuredData } from '../lib/structuredData';
import type { QuoteRequestContext } from '../types';

interface FixerBoliviaPageProps {
  lang: 'es' | 'en';
  onChangeLang: (nextLang: 'es' | 'en') => void;
  onContact: (context?: QuoteRequestContext) => void;
  onNavigatePortfolio: (caseStudyId?: string) => void;
}

const CANONICAL_ES = 'https://freddydev.net/fixer-bolivia';
const CANONICAL_EN = 'https://freddydev.net/en/fixer-bolivia';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

export default function FixerBoliviaPage({
  lang,
  onChangeLang,
  onContact,
  onNavigatePortfolio,
}: FixerBoliviaPageProps) {
  const isEs = lang === 'es';
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\D/g, '');
  const canonicalUrl = isEs ? CANONICAL_ES : CANONICAL_EN;

  const handleDownloadPdf = async () => {
    if (downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      const { downloadProductionSheetPdf } = await import('../lib/productionSheetPdf');
      await downloadProductionSheetPdf(lang);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const faqs = [
    {
      q: isEs ? '¿Qué incluye el servicio de Local Fixer en Bolivia?' : 'What does your Local Fixer service in Bolivia include?',
      a: isEs
        ? 'Investigación periodística previa, gestión de permisos y acreditaciones de prensa, scouting de locaciones en La Paz, Altiplano, Salar de Uyuni y Amazonía (TIPNIS), coordinación de transporte 4x4, acceso a entrevistados locales y soporte técnico de cámara 4K/Full HD.'
        : 'Pre-shoot journalistic research, filming permits and press credentials, location scouting across La Paz, Altiplano, Uyuni Salt Flats and the Amazon (TIPNIS), 4x4 field transport coordination, local interview access, and 4K/Full HD camera support.',
    },
    {
      q: isEs ? '¿Puedes ayudar con permisos de rodaje, drones o ingreso de equipos?' : 'Can you help with filming permits, drones, or gear customs?',
      a: isEs
        ? 'Sí. Oriento sobre requisitos de permisos municipales, acceso a comunidades y áreas protegidas, coordinación con operadores locales de dron con registro DGAC, y opciones para evitar trámites lentos de internación temporal alquilando equipo local en La Paz cuando conviene.'
        : 'Yes. I advise on municipal and community filming permits, protected-area access, vetted local DGAC-registered drone operators, and practical ways to avoid slow temporary customs clearance by sourcing local rental gear in La Paz when appropriate.',
    },
    {
      q: isEs ? '¿Trabajas también de forma remota si nuestro equipo no viaja a Bolivia?' : 'Can you shoot remotely if our crew cannot travel to Bolivia?',
      a: isEs
        ? 'Sí. Puedo cubrir entrevistas, reportajes y B-roll en 4K o Full HD en La Paz y el resto del país, y entregarte el material bruto o editado por Google Drive / Frame.io junto con transcripciones y subtítulos SRT en español/inglés generados con IA local privada.'
        : 'Yes. I can film interviews, news dispatches, and 4K/Full HD B-roll across Bolivia and deliver raw rushes or edited packages via Google Drive / Frame.io, including private local-AI Spanish/English SRT transcripts.',
    },
    {
      q: isEs ? '¿Cómo se realizan los pagos desde el extranjero?' : 'How can international production companies pay?',
      a: isEs
        ? 'Acepto pagos internacionales en USD vía Wise, Payoneer, PayPal o transferencia bancaria SWIFT, con cotización formal y cronograma de entregas claro. En Bolivia también acepto transferencia bancaria y QR.'
        : 'I accept international USD payments via Wise, Payoneer, PayPal, or SWIFT wire transfer, with a clear written scope and delivery schedule. Local bank transfer and QR are also available inside Bolivia.',
    },
  ];

  useEffect(() => {
    const title = fitTitle(
      isEs
        ? 'Fixer en Bolivia y Producción Documental 4K | Freddy Ticona'
        : 'Bolivia Fixer, Documentary Producer & 4K Filmmaker | Freddy Ticona'
    );
    const desc = fitDescription(
      isEs
        ? 'Local fixer y periodista audiovisual en La Paz, Bolivia (+15 años). Permisos, logística en Altiplano y Amazonía, cobertura 4K/Full HD y flujos IA locales.'
        : 'Local fixer, documentary producer & 4K/HD filmmaker in La Paz, Bolivia (15+ years). Permits, Altiplano & Amazon logistics, press coverage & local-AI workflows.'
    );
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:locale', isEs ? 'es_BO' : 'en_US');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const alternates: Array<[string, string]> = [
      ['es', CANONICAL_ES],
      ['en', CANONICAL_EN],
      ['x-default', CANONICAL_EN],
    ];
    alternates.forEach(([code, href]) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.setAttribute('hreflang', code);
        document.head.appendChild(link);
      }
      link.href = href;
    });

    injectStructuredData({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': `${canonicalUrl}#fixer-service`,
          name: isEs
            ? 'Freddy Ticona — Local Fixer y Productor Documental en Bolivia'
            : 'Freddy Ticona — Local Fixer & Documentary Producer in Bolivia',
          description: desc,
          url: canonicalUrl,
          telephone: '+59162408420',
          email: isEs ? 'mailto:contacto@freddydev.net' : 'mailto:production@freddydev.net',
          priceRange: '$$',
          currenciesAccepted: 'USD, BOB',
          paymentAccepted: 'Wise, Payoneer, PayPal, SWIFT, Bank Transfer',
          availableLanguage: ['Spanish', 'English'],
          areaServed: [
            { '@type': 'City', name: 'La Paz' },
            { '@type': 'City', name: 'El Alto' },
            { '@type': 'Place', name: 'Salar de Uyuni' },
            { '@type': 'Place', name: 'TIPNIS / Bolivian Amazon' },
            { '@type': 'Country', name: 'Bolivia' },
          ],
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'La Paz',
            addressRegion: 'La Paz',
            addressCountry: 'BO',
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: isEs ? 'https://freddydev.net/' : 'https://freddydev.net/en' },
            { '@type': 'ListItem', position: 2, name: isEs ? 'Fixer en Bolivia' : 'Bolivia Fixer', item: canonicalUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    });
  }, [isEs, canonicalUrl]);

  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    isEs
      ? 'Hola Freddy, necesito soporte como Local Fixer / Producción Documental en Bolivia. Fechas estimadas: ___ | Locación: ___.'
      : 'Hi Freddy, I need a Local Fixer / Documentary Producer in Bolivia. Target dates: ___ | Location: ___.'
  )}`;

  const services = [
    {
      icon: FileCheck2,
      title: isEs ? 'Permisos, Acreditaciones y Scouting' : 'Permits, Credentials & Scouting',
      desc: isEs
        ? 'Gestión previa de locaciones urbanas, comunidades indígenas, áreas protegidas, entrevistas con autoridades y acreditaciones de prensa.'
        : 'Pre-shoot location scouting, press accreditations, community access protocols, and local permit coordination across Bolivia.',
    },
    {
      icon: Camera,
      title: isEs ? 'Cobertura 4K / Full HD y Renta Local' : '4K / Full HD Crew & Local Gear Rental',
      desc: isEs
        ? 'Equipo propio 4K y Full HD multicámara con audio inalámbrico Rode Wireless GO 3. Si tu guion exige cámaras de cine específicas, coordino la renta local en La Paz.'
        : 'In-house 4K and multi-camera Full HD rig with Rode Wireless GO 3 wireless audio. Need cinema bodies or drone operators? I source vetted local rentals in La Paz.',
    },
    {
      icon: Mountain,
      title: isEs ? 'Logística en Altura (3.600–4.800 msnm) y Selva' : 'High-Altitude (3,600–4,800m) & Jungle Logistics',
      desc: isEs
        ? 'Experiencia comprobada operando en La Paz, El Alto, Salar de Uyuni, Potosí y expediciones fluviales/selváticas en el TIPNIS.'
        : 'Field-tested experience filming in La Paz, El Alto, Uyuni Salt Flats, Potosí, and roadless Amazon expeditions in the TIPNIS.',
    },
    {
      icon: Cpu,
      title: isEs ? 'Workflow Lab IA: Respaldo y Transcripción Local' : 'AI Workflow Lab: Local Backup & Transcription',
      desc: isEs
        ? 'Ingesta verificada offline-first en terreno y transcripción/subtitulado bilingüe 100% privado con IA local (Whisper/SmartSub) sin subir material sensible a la nube.'
        : 'Offline-first field ingest with backup verification plus 100% private local-AI transcription and bilingual SRT subtitling (Whisper/SmartSub).',
    },
  ];

  const rates = [
    {
      tier: isEs ? 'Local Fixer / Productor de Campo' : 'Local Fixer / Field Producer',
      price: 'US$ 250 – 350',
      unit: isEs ? 'por jornada (USD)' : 'per day (USD)',
      items: isEs
        ? ['Scouting, agenda y coordinación de entrevistas', 'Gestión de permisos y logística local (4x4 / traslados)', 'Acompañamiento bilingüe (ES/EN) en terreno']
        : ['Scouting, scheduling & local interview access', 'Permit coordination & field transport logistics', 'On-ground Spanish/English field production support'],
    },
    {
      tier: isEs ? 'Fixer + Camarógrafo 4K / Full HD' : 'Fixer + 4K / Full HD Cameraman',
      price: 'US$ 420 – 580',
      unit: isEs ? 'por jornada (USD)' : 'per day (USD)',
      featured: true,
      items: isEs
        ? ['Producción local + operación de cámara 4K/HD', 'Audio inalámbrico Rode Wireless GO 3', 'Doble respaldo diario + proxies / envíos rápidos']
        : ['Local fixing + 4K/Full HD camera operation', 'Rode Wireless GO 3 wireless interview audio', 'Daily dual backup + fast dailies / proxy delivery'],
    },
    {
      tier: isEs ? 'Paquete Documental / Edición Remota' : 'Documentary Unit / Remote Post',
      price: isEs ? 'A medida' : 'Custom Quote',
      unit: isEs ? 'proyecto cerrado' : 'fixed project scope',
      items: isEs
        ? ['Rodaje multi-jornada en todo Bolivia', 'Montaje en Premiere / Color en DaVinci Resolve', 'Subtítulos bilingües (ES/EN) con IA local privada']
        : ['Multi-day unit across Andes, Uyuni & Amazon', 'Premiere editing & DaVinci Resolve color grading', 'Private local-AI bilingual subtitling (ES/EN)'],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-20 animate-fadeIn text-left">
      {/* Hero */}
      <section className="space-y-6 border-b border-white/10 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/30 rounded-sm text-gold text-xs font-mono font-bold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'La Paz, Bolivia · Servicio para Productoras y Medios' : 'La Paz, Bolivia · For Foreign Crews & Media'}
          </span>
          <button
            type="button"
            onClick={() => onChangeLang(isEs ? 'en' : 'es')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/15 hover:border-gold/50 text-xs font-mono text-stone-300 hover:text-gold transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            {isEs ? 'Read in English (/en/fixer-bolivia)' : 'Leer en Español (/fixer-bolivia)'}
          </button>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight font-display leading-[1.08] max-w-4xl">
          {isEs
            ? 'Fixer en Bolivia, Productor Documental y Cobertura 4K'
            : 'Local Fixer in Bolivia, Documentary Producer & 4K Filmmaker'}
        </h1>

        <p className="text-base md:text-lg text-stone-300 leading-relaxed max-w-3xl font-light">
          {isEs
            ? 'Más de 15 años cubriendo Bolivia en televisión nacional (Bolivia TV, Abya Yala, Red Uno, RTP), Premio Nacional de Periodismo Eduardo Abaroa 2017 y enviado especial en Moscú 2025. Te ayudo a filmar en La Paz, el Altiplano, Uyuni y la Amazonía con logística real, equipo 4K/Full HD y flujos propios de IA local.'
            : 'Over 15 years filming across Bolivia for major broadcast networks (Bolivia TV, Abya Yala, Red Uno, RTP), National Journalism Award winner, and special envoy in Moscow 2025. I help international crews shoot in La Paz, the Altiplano, Uyuni, and the Amazon with real logistics, 4K/HD production, and private local-AI workflows.'}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => PortfolioEvents.whatsappClick()}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1FB855] text-black font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {isEs ? 'Consultar disponibilidad por WhatsApp' : 'Check availability on WhatsApp'}
          </a>
          <button
            type="button"
            onClick={() =>
              onContact({
                serviceId: 'fixer-bolivia',
                serviceName: isEs ? 'Local Fixer / Producción Documental en Bolivia' : 'Local Fixer / Documentary Production in Bolivia',
                price: 0,
              })
            }
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold hover:bg-gold-hover text-black font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            {isEs ? 'Enviar brief por correo' : 'Send production brief'}
          </button>
          <button
            type="button"
            disabled={downloadingPdf}
            onClick={() => void handleDownloadPdf()}
            className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/[0.04] hover:bg-white/[0.1] disabled:opacity-60 border border-white/15 hover:border-gold/50 text-white rounded-sm text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer"
          >
            {downloadingPdf ? (
              <Loader2 className="w-4 h-4 animate-spin text-gold" aria-hidden="true" />
            ) : (
              <Download className="w-4 h-4 text-gold" aria-hidden="true" />
            )}
            {isEs ? 'Ficha de Producción (PDF 1 pág.)' : '1-Page Production Sheet (PDF)'}
          </button>
        </div>

        <p className="text-xs font-mono text-stone-400 flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            {isEs ? 'Pagos internacionales: Wise · Payoneer · PayPal · SWIFT' : 'International payments: Wise · Payoneer · PayPal · SWIFT'}
          </span>
          <span>GMT-4 (La Paz) · {isEs ? 'Respuesta < 24 h' : 'Reply < 24h'}</span>
        </p>
      </section>

      {/* Capabilities Grid */}
      <section className="space-y-8">
        <div className="space-y-2">
          <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
            {isEs ? 'Qué resuelvo en terreno' : 'What I handle on the ground'}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
            {isEs ? 'Soporte integral para rodajes en Bolivia' : 'End-to-end field production support in Bolivia'}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="bg-white/[0.02] border border-white/10 hover:border-gold/30 rounded-sm p-6 space-y-3 transition-colors">
                <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center text-gold">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white font-display">{s.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Regions covered */}
      <section className="bg-white/[0.02] border border-white/10 rounded-sm p-6 md:p-8 space-y-5">
        <div className="flex items-center gap-2 text-gold text-xs font-mono font-bold uppercase tracking-widest">
          <MapPin className="w-4 h-4" aria-hidden="true" />
          <span>{isEs ? 'Cobertura geográfica en Bolivia' : 'Regions covered across Bolivia'}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="space-y-1">
            <div className="font-bold text-white flex items-center gap-1.5">
              <Mountain className="w-4 h-4 text-gold" aria-hidden="true" />
              {isEs ? 'Andes y Altiplano' : 'Andes & Altiplano'}
            </div>
            <p className="text-xs text-stone-400">La Paz, El Alto, Lago Titicaca, Salar de Uyuni, Potosí y Oruro.</p>
          </div>
          <div className="space-y-1">
            <div className="font-bold text-white flex items-center gap-1.5">
              <Trees className="w-4 h-4 text-gold" aria-hidden="true" />
              {isEs ? 'Amazonía y Yungas' : 'Amazon & Yungas'}
            </div>
            <p className="text-xs text-stone-400">TIPNIS (Isiboro Sécure), Coroico, Rurrenabaque, Beni y Pando.</p>
          </div>
          <div className="space-y-1">
            <div className="font-bold text-white flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-gold" aria-hidden="true" />
              {isEs ? 'Valles y Oriente' : 'Valleys & Lowlands'}
            </div>
            <p className="text-xs text-stone-400">Cochabamba, Sucre, Tarija y Santa Cruz de la Sierra.</p>
          </div>
        </div>
      </section>

      {/* Reference USD Rates */}
      <section className="space-y-8">
        <div className="space-y-2">
          <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
            {isEs ? 'Tarifas referenciales internacionales' : 'Transparent reference rates'}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
            {isEs ? 'Inversión estimada en USD' : 'Estimated USD day rates'}
          </h2>
          <p className="text-sm text-stone-400 max-w-2xl">
            {isEs
              ? 'Tarifas referenciales para productoras extranjeras y ONGs. Viáticos fuera de La Paz y renta de cámaras de cine especializadas se cotizan aparte con transparencia.'
              : 'Reference rates for foreign crews and NGOs. Travel expenses outside La Paz and specialized cinema camera rentals are quoted transparently as pass-through costs.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rates.map((r) => (
            <div
              key={r.tier}
              className={`rounded-sm p-6 flex flex-col justify-between space-y-6 border ${
                r.featured ? 'bg-gold/[0.04] border-gold/40' : 'bg-white/[0.02] border-white/10'
              }`}
            >
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-white font-display">{r.tier}</h3>
                <div>
                  <div className="text-2xl font-black text-gold font-display">{r.price}</div>
                  <div className="text-xs font-mono text-stone-400">{r.unit}</div>
                </div>
                <ul className="space-y-2 pt-2">
                  {r.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-stone-300">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() =>
                  onContact({
                    serviceId: 'fixer-bolivia',
                    serviceName: r.tier,
                    price: 0,
                  })
                }
                className="w-full px-4 py-2.5 bg-white/5 hover:bg-gold hover:text-black border border-white/15 hover:border-gold text-white rounded-sm text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                {isEs ? 'Solicitar cotización' : 'Request quote'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Visible FAQ Section (synced 1:1 with FAQPage JSON-LD) */}
      <section className="border-t border-white/10 pt-10 space-y-6" aria-labelledby="fixer-faq-heading">
        <div className="space-y-2">
          <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
            {isEs ? 'Preguntas frecuentes' : 'Frequently asked questions'}
          </span>
          <h2 id="fixer-faq-heading" className="text-2xl md:text-3xl font-bold text-white font-display">
            {isEs ? 'Logística, permisos y pagos en Bolivia' : 'Logistics, permits & payments in Bolivia'}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((item) => (
            <details
              key={item.q}
              open
              className="bg-white/[0.02] border border-white/10 rounded-sm p-5 space-y-2.5 group"
            >
              <summary className="text-sm md:text-base font-bold text-white font-display cursor-pointer list-none flex items-start justify-between gap-3">
                <span>{item.q}</span>
              </summary>
              <p className="text-xs md:text-sm text-stone-300 leading-relaxed pt-1">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Proof / Case Studies Links */}
      <section className="border-t border-white/10 pt-10 space-y-5">
        <h2 className="text-xl md:text-2xl font-bold text-white font-display">
          {isEs ? 'Casos verificables en campo' : 'Verifiable field track record'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigatePortfolio('world-atomic-week-2025')}
            className="text-left p-5 bg-white/[0.02] border border-white/10 hover:border-gold/40 rounded-sm flex items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <div>
              <div className="text-[11px] font-mono text-gold uppercase">2025 · Moscow · Bolivia TV</div>
              <div className="text-base font-bold text-white font-display mt-1">World Atomic Week 2025 — International Coverage</div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigatePortfolio('documental-tipnis-el-placer-de-servir')}
            className="text-left p-5 bg-white/[0.02] border border-white/10 hover:border-gold/40 rounded-sm flex items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <div>
              <div className="text-[11px] font-mono text-gold uppercase">2018 · TIPNIS Amazon · Abya Yala TV</div>
              <div className="text-base font-bold text-white font-display mt-1">Doctors in the TIPNIS — Documentary Series</div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
