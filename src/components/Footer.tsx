/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId } from '../types';
import { Linkedin, Mail, Phone, MapPin, ArrowUp, X, ShieldCheck, FileText, Cookie } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../config';
import { PortfolioEvents } from '../lib/analytics';

interface FooterProps {
  handleNavToTab: (page: PageId) => void;
  lang: 'es' | 'en';
  t: Record<string, string>;
  onOpenPrivacy?: () => void;
}

export default function Footer({ handleNavToTab, lang, t, onOpenPrivacy }: FooterProps) {
  const getPageHref = (pageId: PageId) => (pageId === 'inicio' ? '/' : `/${pageId}`);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, pageId: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    handleNavToTab(pageId);
  };

  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent('freddydev:open-cookie-preferences'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 text-stone-400 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          {/* Column 1: Brand & Description */}
          <div className="md:col-span-2 space-y-4">
            <a
              href="/"
              className="inline-flex items-center gap-3 cursor-pointer"
              onClick={(e) => handleLinkClick(e, 'inicio')}
            >
              <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center font-bold text-black text-sm">
                FT
              </div>
              <span className="font-display text-lg font-bold text-white tracking-widest uppercase">
                Guzmán
              </span>
            </a>
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed font-light">
              {lang === 'es' 
                ? 'Realizador audiovisual y camarógrafo boliviano con más de 15 años capturando momentos históricos, documentales culturales y coberturas periodísticas en alta fidelidad.'
                : 'Bolivian videographer and editor with over 15 years capturing historic events, cultural documentaries, and high-fidelity television broadcasting.'}
            </p>
            <div className="flex items-center gap-3 pt-2 flex-wrap">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-social-linkedin"
                className="w-8 h-8 bg-white/5 rounded-sm flex items-center justify-center hover:bg-gold hover:text-black text-stone-300 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-social-x"
                className="w-8 h-8 bg-white/5 rounded-sm flex items-center justify-center hover:bg-gold hover:text-black text-stone-300 transition-colors duration-200"
                aria-label="X (Twitter)"
              >
                <X className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                id="footer-social-email"
                className="w-8 h-8 bg-white/5 rounded-sm flex items-center justify-center hover:bg-gold hover:text-black text-stone-300 transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold">
              {lang === 'es' ? 'Navegación' : 'Navigation'}
            </h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a href={getPageHref('inicio')} onClick={(e) => handleLinkClick(e, 'inicio')} className="hover:text-gold transition-colors duration-200 inline-block">
                  {t.navHome}
                </a>
              </li>
              <li>
                <a href={getPageHref('sobre-mi')} onClick={(e) => handleLinkClick(e, 'sobre-mi')} className="hover:text-gold transition-colors duration-200 inline-block">
                  {t.navAbout}
                </a>
              </li>
              <li>
                <a href={getPageHref('portafolio')} onClick={(e) => handleLinkClick(e, 'portafolio')} className="hover:text-gold transition-colors duration-200 inline-block">
                  {t.navPortfolio}
                </a>
              </li>
              <li>
                <a href={getPageHref('servicios')} onClick={(e) => handleLinkClick(e, 'servicios')} className="hover:text-gold transition-colors duration-200 inline-block">
                  {lang === 'es' ? 'Servicios' : 'Services'}
                </a>
              </li>
              <li>
                <a href={getPageHref('blog')} onClick={(e) => handleLinkClick(e, 'blog')} className="hover:text-gold transition-colors duration-200 inline-block">
                  {t.navBlog}
                </a>
              </li>
              <li>
                <a href={getPageHref('guias')} onClick={(e) => handleLinkClick(e, 'guias')} className="hover:text-gold transition-colors duration-200 inline-block">
                  {t.navGuides || (lang === 'es' ? 'Guías Bolivia' : 'Bolivia Guides')}
                </a>
              </li>
              <li>
                <a href={getPageHref('cv')} onClick={(e) => handleLinkClick(e, 'cv')} className="hover:text-gold transition-colors duration-200 inline-block">
                  {t.navCv}
                </a>
              </li>
              <li>
                <a href={getPageHref('contacto')} onClick={(e) => handleLinkClick(e, 'contacto')} className="hover:text-gold transition-colors duration-200 inline-block">
                  {t.navContact}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details & Location */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold">
              {lang === 'es' ? 'Contacto' : 'Contact'}
            </h4>
            <ul className="space-y-3 text-sm font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <a href={`https://wa.me/${CONTACT_INFO.phoneNumber.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" onClick={() => PortfolioEvents.whatsappClick()} className="hover:text-white transition-colors">
                  {CONTACT_INFO.phoneNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <a href={`mailto:${CONTACT_INFO.email}`} onClick={() => PortfolioEvents.emailClick()} className="hover:text-white transition-colors break-all">
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal links (AdSense requirement: public, indexable legal pages) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 pb-8 border-t border-white/5">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold">
              Legal
            </h3>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              <li>
                <a
                  href="/privacidad"
                  onClick={(e) => handleLinkClick(e, 'privacidad')}
                  className="hover:text-gold transition-colors duration-200 inline-block"
                >
                  {lang === 'es' ? 'Política de Privacidad y Cookies' : 'Privacy & Cookies Policy'}
                </a>
              </li>
              <li>
                <a
                  href="/terminos"
                  onClick={(e) => handleLinkClick(e, 'terminos')}
                  className="hover:text-gold transition-colors duration-200 inline-block"
                >
                  {lang === 'es' ? 'Términos de Uso y Aviso Legal' : 'Terms of Use & Legal Notice'}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="inline-flex items-center gap-1.5 text-stone-300 hover:text-gold transition-colors duration-200 cursor-pointer"
                >
                  <Cookie className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{lang === 'es' ? 'Configurar cookies' : 'Cookie preferences'}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-center sm:text-left space-y-1">
            <p>{t.footerCopyright}</p>
            <p className="text-stone-400 font-mono">
              {lang === 'es'
                ? 'Desarrollado con alto estándar estético en React.'
                : 'Crafted with premium styling in React.'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={scrollToTop}
              id="back-to-top-button"
              className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border border-white/10 rounded-sm text-stone-300 hover:text-white hover:border-gold/40 hover:bg-white/10 transition-all duration-200 cursor-pointer"
            >
              <span>{lang === 'es' ? 'Volver arriba' : 'Back to top'}</span>
              <ArrowUp className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Compliance badges (sobrios, sin sellos genéricos) */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] text-stone-400 font-mono">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-gold/80" aria-hidden="true" />
            {lang === 'es' ? 'Cumplimiento GDPR' : 'GDPR Compliant'}
          </span>
          <span className="text-stone-600" aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-gold/80" aria-hidden="true" />
            {lang === 'es' ? 'Ley N° 164 Bolivia' : 'Law N° 164 Bolivia'}
          </span>
          <span className="text-stone-600" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onOpenPrivacy?.()}
            className="inline-flex items-center gap-1.5 text-stone-400 hover:text-gold transition-colors cursor-pointer"
          >
            <FileText className="w-3 h-3" aria-hidden="true" />
            {lang === 'es' ? 'Resumen de Privacidad' : 'Privacy Summary'}
          </button>
        </div>

        {/* Admin link (discreto) */}
        <div className="pt-4 text-center">
          <button
            onClick={() => handleNavToTab('admin')}
            className="text-stone-400 hover:text-stone-300 text-[10px] font-mono transition-colors cursor-pointer"
          >
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
