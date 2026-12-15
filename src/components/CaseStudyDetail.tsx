/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import SizedImg from './SizedImg';
import LiteYouTubeEmbed from './LiteYouTubeEmbed';
import { CaseStudy, QuoteRequestContext } from '../types';
import { CONTACT_INFO } from '../config';
import { PortfolioEvents } from '../lib/analytics';
import { fitTitle, fitDescription } from '../lib/seo';
import { injectStructuredData } from '../lib/structuredData';
import { ArrowLeft, Award, Cpu, CheckCircle2, ShieldAlert, Compass, Image, MonitorPlay, MessageCircle, Mail } from 'lucide-react';

interface CaseStudyDetailProps {
  caseStudy: CaseStudy;
  lang: 'es' | 'en';
  t: any;
  onBack: () => void;
  onContact?: (context?: QuoteRequestContext) => void;
}

export default function CaseStudyDetail({ caseStudy, lang, t, onBack, onContact }: CaseStudyDetailProps) {
  const isEs = lang === 'es';
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\D/g, '');
  const titleText = isEs ? caseStudy.title : caseStudy.titleEn;
  const subtitleText = isEs ? caseStudy.subtitleEs : caseStudy.subtitleEn;

  useEffect(() => {
    const url = `https://freddydev.net/portafolio/${caseStudy.id}`;
    const seoTitle = fitTitle(`${titleText} | Freddy Ticona`);
    const seoDesc = fitDescription(subtitleText);
    document.title = seoTitle;

    const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = value;
    };
    setMeta('name', 'description', seoDesc);
    setMeta('property', 'og:title', seoTitle);
    setMeta('property', 'og:description', seoDesc);
    setMeta('property', 'og:url', url);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    injectStructuredData({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CreativeWork',
          '@id': `${url}#case-study`,
          name: titleText,
          description: seoDesc,
          url,
          image: `https://freddydev.net${caseStudy.imageUrl}`,
          creator: { '@id': 'https://freddydev.net/#person' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: 'https://freddydev.net/' },
            { '@type': 'ListItem', position: 2, name: isEs ? 'Portafolio' : 'Portfolio', item: 'https://freddydev.net/portafolio' },
            { '@type': 'ListItem', position: 3, name: titleText, item: url },
          ],
        },
      ],
    });
  }, [caseStudy.id, caseStudy.imageUrl, isEs, titleText, subtitleText]);

  const waQuoteHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    isEs
      ? `Hola Freddy, vi tu caso de estudio "${caseStudy.title}" y me interesa cotizar una producción o cobertura similar.`
      : `Hi Freddy, I saw your "${caseStudy.titleEn}" case study and would like to quote a similar production or field coverage in Bolivia.`
  )}`;
  return (
    <article className="space-y-12 animate-fadeIn max-w-5xl mx-auto text-left">
      {/* Back button */}
      <div>
        <button
          onClick={onBack}
          id="back-to-portfolio-button"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 hover:border-gold/50 hover:bg-white/10 text-stone-300 hover:text-white rounded-sm text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-gold" />
          <span>{t.backToPortfolio}</span>
        </button>
      </div>

      {/* Header Card */}
      <div className="relative overflow-hidden bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-10 space-y-4">
        <div className="absolute top-0 right-0 p-6 opacity-5 hidden sm:block">
          <Award className="w-40 h-40 text-gold" />
        </div>

        {caseStudy.awardEs && (
          <div className="inline-flex items-center gap-2 bg-gold text-[#050505] px-3 py-1 rounded-sm text-xs font-mono font-bold uppercase tracking-widest">
            <Award className="w-4 h-4" />
            <span>{lang === 'es' ? caseStudy.awardEs : caseStudy.awardEn}</span>
          </div>
        )}

        <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight leading-tight max-w-3xl font-display">
          {lang === 'es' ? caseStudy.title : caseStudy.titleEn}
        </h1>
        <p className="text-gold font-mono text-sm md:text-base font-bold uppercase tracking-wider">
          {lang === 'es' ? caseStudy.subtitleEs : caseStudy.subtitleEn}
        </p>

        {/* Technical quick badges */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs text-stone-400 font-mono border-t border-white/5">
          <div>
            <span className="text-stone-500 mr-1 uppercase font-bold">{lang === 'es' ? 'Rol:' : 'Role:'}</span>
            <span className="text-white font-semibold">{lang === 'es' ? caseStudy.roleEs : caseStudy.roleEn}</span>
          </div>
          <div className="hidden sm:block text-stone-800">|</div>
          <div>
            <span className="text-stone-500 mr-1 uppercase font-bold">{lang === 'es' ? 'Equipo:' : 'Team:'}</span>
            <span className="text-white font-semibold">{lang === 'es' ? caseStudy.teamEs : caseStudy.teamEn}</span>
          </div>
        </div>
      </div>

      {/* Showreel / Video Embed */}
      {caseStudy.videoUrl && (
        <div className="space-y-3">
          <h2 className="text-xs font-mono font-bold text-stone-500 uppercase tracking-widest flex items-center gap-1.5">
            <MonitorPlay className="w-4 h-4 text-gold" />
            <span>{lang === 'es' ? 'Video Reportaje Completo' : 'Complete Video Report'}</span>
          </h2>
          <div className="rounded-sm overflow-hidden bg-[#050505] border border-white/5 shadow-2xl">
            <LiteYouTubeEmbed
              videoUrlOrId={caseStudy.videoUrl}
              title={lang === 'es' ? caseStudy.title : caseStudy.titleEn}
              posterUrl={caseStudy.imageUrl}
              lang={lang}
            />
          </div>
        </div>
      )}

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Storytelling Narrative (Context, Challenges, Solutions, Results) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Section: Context */}
          <section className="space-y-3.5">
            <h2 className="text-lg md:text-xl font-bold text-white tracking-tight flex items-center gap-2 border-b border-white/5 pb-2 font-display">
              <Compass className="w-5 h-5 text-gold" />
              <span>{t.caseStudyContext}</span>
            </h2>
            <p className="text-stone-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-light">
              {lang === 'es' ? caseStudy.contextEs : caseStudy.contextEn}
            </p>
          </section>

          {/* Section: Challenges */}
          <section className="space-y-3.5 bg-rose-500/5 p-6 rounded-sm border border-rose-500/10">
            <h2 className="text-lg md:text-xl font-bold tracking-tight flex items-center gap-2 border-b border-rose-500/10 pb-2 text-rose-400 font-display">
              <ShieldAlert className="w-5 h-5" />
              <span>{t.caseStudyChallenges}</span>
            </h2>
            <p className="text-stone-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-light">
              {lang === 'es' ? caseStudy.challengesEs : caseStudy.challengesEn}
            </p>
          </section>

          {/* Section: Solutions */}
          <section className="space-y-3.5">
            <h2 className="text-lg md:text-xl font-bold text-white tracking-tight flex items-center gap-2 border-b border-white/5 pb-2 font-display">
              <CheckCircle2 className="w-5 h-5 text-gold" />
              <span>{t.caseStudySolutions}</span>
            </h2>
            <p className="text-stone-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-light">
              {lang === 'es' ? caseStudy.solutionsEs : caseStudy.solutionsEn}
            </p>
          </section>

          {/* Section: Result */}
          <section className="space-y-3.5 bg-gold/5 p-6 rounded-sm border border-gold/10">
            <h2 className="text-lg md:text-xl font-bold text-gold tracking-tight flex items-center gap-2 border-b border-gold/10 pb-2 font-display">
              <Award className="w-5 h-5" />
              <span>{t.caseStudyResult}</span>
            </h2>
            <p className="text-stone-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-semibold font-serif italic">
              {lang === 'es' ? caseStudy.resultEs : caseStudy.resultEn}
            </p>
          </section>

        </div>

        {/* Right Side: Technical Specs Sidebar */}
        <div className="space-y-6">
          {/* Hardware list */}
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold flex items-center gap-2 pb-2 border-b border-white/5 font-mono">
              <Cpu className="w-4 h-4" />
              <span>{t.caseStudyHardware}</span>
            </h3>
            <ul className="space-y-2.5 text-xs font-mono text-stone-300">
              {(lang === 'es' ? caseStudy.hardwareEs : caseStudy.hardwareEn).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-gold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Software list */}
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold flex items-center gap-2 pb-2 border-b border-white/5 font-mono">
              <MonitorPlay className="w-4 h-4" />
              <span>{t.caseStudySoftware}</span>
            </h3>
            <ul className="space-y-2.5 text-xs font-mono text-stone-300">
              {(lang === 'es' ? caseStudy.softwareEs : caseStudy.softwareEn).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-gold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Section: BTS Image Gallery */}
      {caseStudy.btsImages && caseStudy.btsImages.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-white/5">
          <h2 className="text-lg md:text-xl font-bold text-white tracking-tight flex items-center gap-2 font-display">
            <Image className="w-5 h-5 text-gold" />
            <span>{t.caseStudyBts}</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudy.btsImages.map((img, idx) => (
              <figure key={idx} className="bg-white/[0.02] border border-white/5 p-3 rounded-sm overflow-hidden space-y-3">
                <div className="aspect-video bg-[#050505] rounded-sm overflow-hidden border border-white/5">
                  <SizedImg
                    src={img.url}
                    alt={lang === 'es' ? img.captionEs : img.captionEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-102 transition-transform duration-500"
                  />
                </div>
                <figcaption className="text-xs text-stone-400 font-mono leading-relaxed text-left pl-1 border-l border-gold/50 font-bold uppercase tracking-wider">
                  {lang === 'es' ? img.captionEs : img.captionEn}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Conversion CTA */}
      <section className="bg-gradient-to-br from-gold/[0.06] via-[#050505] to-white/[0.02] border border-gold/25 rounded-sm p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gold">
            {isEs ? '¿Planeas un rodaje o cobertura similar?' : 'Planning a similar shoot or coverage?'}
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-white font-display">
            {isEs
              ? 'Producción documental 4K/HD y Local Fixer en toda Bolivia'
              : '4K/HD Documentary Production & Local Fixer across Bolivia'}
          </h2>
          <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
            {isEs
              ? 'Cuéntame fechas, locación y alcance. Respondo en menos de 24 horas con propuesta clara en BOB o USD.'
              : 'Share your dates, locations, and scope. I reply within 24 hours with a clear USD or BOB production quote.'}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href={waQuoteHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => PortfolioEvents.whatsappClick()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#1FB855] text-black font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {isEs ? 'Cotizar por WhatsApp' : 'Quote on WhatsApp'}
          </a>
          {onContact && (
            <button
              type="button"
              onClick={() =>
                onContact({
                  serviceId: 'reportaje-impacto',
                  serviceName: isEs ? `Producción similar a: ${caseStudy.title}` : `Production similar to: ${caseStudy.titleEn}`,
                  price: 0,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-gold hover:bg-gold-hover text-black font-bold rounded-sm text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              {isEs ? 'Solicitar propuesta' : 'Request proposal'}
            </button>
          )}
        </div>
      </section>

      {/* Bottom Back Button */}
      <div className="pt-8 text-center border-t border-white/5">
        <button
          onClick={onBack}
          id="back-to-portfolio-bottom-button"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 hover:border-gold hover:bg-white/10 text-stone-300 hover:text-white rounded-sm text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-gold" />
          <span>{t.backToPortfolio}</span>
        </button>
      </div>
    </article>
  );
}
