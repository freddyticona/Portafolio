/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * FixerBoliviaPage — Landing bilingüe (/fixer-bolivia y /en/fixer-bolivia)
 * orientada a productoras extranjeras, documentales, agencias de prensa y ONGs
 * que necesitan local fixer, cobertura 4K/Full HD y logística en Bolivia.
 */

import React, { useEffect } from 'react';
import {
  Camera,
  CheckCircle2,
  Compass,
  Cpu,
  FileCheck2,
  Globe,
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
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\D/g, '');
  const canonicalUrl = isEs ? CANONICAL_ES : CANONICAL_EN;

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
          email: 'mailto:freddyticona62@gmail.com',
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
          mainEntity: [
            {
              '@type': 'Question',
              name: isEs ? '¿Qué incluye el servicio de Local Fixer en Bolivia?' : 'What does your Local Fixer service in Bolivia include?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: isEs
                  ? 'Investigación periodística, gestión de permisos y acreditaciones, scouting de locaciones en La Paz, Altiplano, Uyuni y Amazonía, transporte 4x4, coordinación de entrevistas locales y soporte técnico de cámara 4K/Full HD.'
                  : 'Journalistic research, filming permits and press credentials, location scouting across La Paz, Altiplano, Uyuni and the Amazon, 4x4 field logistics, local interview coordination, and 4K/Full HD camera support.',
              },
            },
            {
              '@type': 'Question',
              name: isEs ? '¿Cómo se realizan los pagos desde el extranjero?' : 'How can international production companies pay?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: isEs
                  ? 'Acepto pagos internacionales en USD vía Wise, Payoneer, PayPal o transferencia bancaria SWIFT, con cotización formal y cronograma de entregas claro.'
                  : 'I accept international USD payments via Wise, Payoneer, PayPal, or SWIFT bank transfer, with a clear written scope and delivery schedule.',
              },
            },
          ],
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
