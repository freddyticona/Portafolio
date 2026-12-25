/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { PageId } from '../types';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';

interface NavbarProps {
  activePage: PageId;
  handleNavToTab: (page: PageId) => void;
  lang: 'es' | 'en';
  setLang: (lang: 'es' | 'en') => void;
  t: Record<string, string>;
  dimmed?: boolean;
  setDimmed?: (v: boolean) => void;
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export default function Navbar({ activePage, handleNavToTab, lang, setLang, t, isDark = true, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contentOpen, setContentOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cerrar los menús al navegar.
  useEffect(() => {
    setContentOpen(false);
    setMoreOpen(false);
    setMobileMenuOpen(false);
  }, [activePage]);

  useEffect(() => {
    if (!contentOpen && !moreOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (contentOpen && contentRef.current && !contentRef.current.contains(target)) {
        setContentOpen(false);
      }
      if (moreOpen && moreRef.current && !moreRef.current.contains(target)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContentOpen(false);
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [contentOpen, moreOpen]);

  // El panel móvil se cierra con Escape o clic fuera, bloquea el scroll y restaura el foco.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    mobileFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (mobileMenuRef.current?.contains(target) || mobileToggleRef.current?.contains(target)) return;
      setMobileMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    // Si se pasa a escritorio con el panel abierto, hay que liberar el scroll.
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onDesktop);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktop);
      document.body.style.overflow = previousOverflow;
      const focusTarget = mobileFocusRef.current && mobileFocusRef.current !== document.body
        ? mobileFocusRef.current
        : mobileToggleRef.current;
      if (focusTarget?.isConnected) focusTarget.focus();
    };
  }, [mobileMenuOpen]);

  const primaryItems: { id: PageId; label: string }[] = [
    { id: 'inicio', label: t.navHome },
    { id: 'portafolio', label: t.navPortfolio },
    { id: 'servicios', label: lang === 'es' ? 'Servicios' : 'Services' },
    { id: 'fixer-bolivia', label: 'Fixer Bolivia' },
  ];

  const contentItems: { id: PageId; label: string }[] = [
    { id: 'blog', label: t.navBlog },
    { id: 'guias', label: t.navGuides },
    { id: 'galeria', label: lang === 'es' ? 'Galería' : 'Gallery' },
  ];

  const moreItems: { id: PageId; label: string }[] = [
    { id: 'sobre-mi', label: t.navAbout },
    { id: 'cv', label: t.navCv },
    { id: 'tienda', label: lang === 'es' ? 'Tienda' : 'Store' },
    { id: 'reservas', label: lang === 'es' ? 'Reservas' : 'Booking' },
  ];

  const secondaryItems: { id: PageId; label: string }[] = [
    { id: 'contacto', label: t.navContact },
  ];

  const navItems = [...primaryItems, ...contentItems, ...moreItems, ...secondaryItems];
  const contentActive = contentItems.some((item) => item.id === activePage);
  const moreActive = moreItems.some((item) => item.id === activePage);

  const showEditorialThemeToggle =
    activePage === 'blog' || activePage === 'guias' || activePage === 'turismo-bolivia';

  const getPageHref = (pageId: PageId) => {
    if (pageId === 'inicio') return '/';
    if (pageId === 'fixer-bolivia') return lang === 'en' ? '/en/fixer-bolivia' : '/fixer-bolivia';
    return `/${pageId}`;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, pageId: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    handleNavClick(pageId);
  };

  const handleNavClick = (pageId: PageId) => {
    handleNavToTab(pageId);
    setMobileMenuOpen(false);
    setContentOpen(false);
    setMoreOpen(false);
  };

  const toggleLanguage = () => {
    const nextLang = lang === 'es' ? 'en' : 'es';
    setLang(nextLang);
  };

  const desktopItemClass = (isActive: boolean) =>
    `px-2.5 py-1.5 rounded-sm text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 relative ${
      isActive ? 'text-gold bg-white/5 font-bold' : 'text-stone-400 hover:text-gold hover:bg-white/5'
    }`;

  return (
    <nav className={`sticky top-0 z-50 bg-[#050505]/90 border-b border-white/5 backdrop-blur-md transition-all duration-300 ${scrolled ? 'shadow-lg shadow-black/20' : ''}`} role="navigation" aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14' : 'h-20'}`}>
          {/* Logo & Brand Name */}
          <a
            href="/"
            className="min-w-0 flex items-center gap-2 sm:gap-3 cursor-pointer"
            onClick={(e) => handleLinkClick(e, 'inicio')}
            aria-label={lang === 'es' ? 'Freddy Ticona — Inicio' : 'Freddy Ticona — Home'}
          >
            <div className={`shrink-0 bg-gold rounded-sm flex items-center justify-center font-black text-[#050505] tracking-tighter transition-all duration-300 ${scrolled ? 'w-7 h-7 text-sm' : 'w-9 h-9 sm:w-10 sm:h-10 text-base sm:text-lg'}`}>
              FT
            </div>
            <div className="leading-none min-w-0">
              <span className={`font-display font-bold tracking-[0.08em] sm:tracking-[0.12em] text-white uppercase block truncate transition-all duration-300 ${scrolled ? 'text-xs' : 'text-sm sm:text-base'}`}>
                Freddy Ticona
              </span>
              <span className={`font-mono text-gold/80 tracking-[0.06em] sm:tracking-[0.12em] block uppercase font-bold truncate transition-all duration-300 ${scrolled ? 'text-[8px] sm:text-[9px]' : 'text-[9px] sm:text-[11px]'}`}>
                {lang === 'es' ? 'Realizador Audiovisual' : 'Filmmaker & Cinematographer'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {primaryItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  href={getPageHref(item.id)}
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={item.label}
                  className={desktopItemClass(isActive)}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-[-10px] left-0 right-0 h-[1px] bg-gold" aria-hidden="true" />
                  )}
                </a>
              );
            })}

            {/* Desplegable: Blog / Guías */}
            <div className="relative" ref={contentRef}>
              <button
                type="button"
                id="nav-content-toggle"
                onClick={() => setContentOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={contentOpen}
                aria-controls="nav-content-menu"
                aria-label={lang === 'es' ? 'Contenido: blog y guías' : 'Content: blog and guides'}
                className={`${desktopItemClass(contentActive || contentOpen)} inline-flex items-center gap-1`}
              >
                {lang === 'es' ? 'Contenido' : 'Content'}
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${contentOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                {contentActive && (
                  <span className="absolute bottom-[-10px] left-0 right-0 h-[1px] bg-gold" aria-hidden="true" />
                )}
              </button>

              {contentOpen && (
                <div
                  id="nav-content-menu"
                  role="menu"
                  aria-label={lang === 'es' ? 'Contenido' : 'Content'}
                  className="absolute left-0 top-full mt-3 w-48 rounded-sm border border-white/10 bg-[#0a0a0a] shadow-2xl shadow-black/60 p-1.5 animate-fadeIn"
                >
                  {contentItems.map((item) => {
                    const isActive = activePage === item.id;
                    return (
                      <a
                        href={getPageHref(item.id)}
                        key={item.id}
                        id={`nav-item-${item.id}`}
                        onClick={(e) => handleLinkClick(e, item.id)}
                        role="menuitem"
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-[11px] font-semibold uppercase tracking-wider text-left transition-colors ${
                          isActive ? 'text-gold bg-gold/10' : 'text-stone-300 hover:text-gold hover:bg-white/5'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Desplegable: Trayectoria y Más */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                id="nav-more-toggle"
                onClick={() => {
                  setMoreOpen((v) => !v);
                  setContentOpen(false);
                }}
                aria-haspopup="menu"
                aria-expanded={moreOpen}
                aria-controls="nav-more-menu"
                className={`${desktopItemClass(moreActive || moreOpen)} inline-flex items-center gap-1 cursor-pointer`}
              >
                {lang === 'es' ? 'Trayectoria' : 'About'}
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                {moreActive && (
                  <span className="absolute bottom-[-10px] left-0 right-0 h-[1px] bg-gold" aria-hidden="true" />
                )}
              </button>

              {moreOpen && (
                <div
                  id="nav-more-menu"
                  role="menu"
                  aria-label={lang === 'es' ? 'Trayectoria y recursos' : 'About and resources'}
                  className="absolute left-0 top-full mt-3 w-48 rounded-sm border border-white/10 bg-[#0a0a0a] shadow-2xl shadow-black/60 p-1.5 animate-fadeIn"
                >
                  {moreItems.map((item) => {
                    const isActive = activePage === item.id;
                    return (
                      <a
                        href={getPageHref(item.id)}
                        key={item.id}
                        id={`nav-item-${item.id}`}
                        onClick={(e) => handleLinkClick(e, item.id)}
                        role="menuitem"
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-[11px] font-semibold uppercase tracking-wider text-left transition-colors ${
                          isActive ? 'text-gold bg-gold/10' : 'text-stone-300 hover:text-gold hover:bg-white/5'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {secondaryItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  href={getPageHref(item.id)}
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={item.label}
                  className={`ml-1 px-3.5 py-1.5 rounded-sm text-[11px] font-mono font-bold uppercase tracking-wider border transition-all duration-200 ${
                    isActive
                      ? 'bg-gold text-black border-gold'
                      : 'border-gold/40 text-gold hover:bg-gold hover:text-black'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Language Switcher and Actions */}
          <div className="hidden lg:flex items-center gap-2">
            {showEditorialThemeToggle && (
              <button
                type="button"
                onClick={onToggleTheme}
                id="theme-toggle-desktop"
                aria-label={isDark ? (lang === 'es' ? 'Cambiar a modo claro editorial' : 'Switch to light editorial mode') : (lang === 'es' ? 'Cambiar a modo oscuro cinematográfico' : 'Switch to dark cinematic mode')}
                title={isDark ? (lang === 'es' ? 'Modo claro editorial' : 'Light editorial mode') : (lang === 'es' ? 'Modo oscuro' : 'Dark mode')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm border transition-all duration-200 text-xs font-mono font-semibold cursor-pointer ${
                  !isDark ? 'bg-gold/15 border-gold/40 text-gold' : 'border-white/10 text-stone-300 hover:text-gold hover:bg-white/5'
                }`}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={isDark ? 'M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z' : 'M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z'} />
                </svg>
              </button>
            )}
            <button
              type="button"
              onClick={toggleLanguage}
              id="language-toggle-desktop"
              aria-label={lang === 'es' ? 'EN — Cambiar a inglés' : 'ES — Switch to Spanish'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/10 text-stone-300 hover:text-gold hover:bg-white/5 transition-all duration-200 text-xs font-mono font-semibold"
            >
              <Globe className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{lang === 'es' ? 'EN' : 'ES'}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            {showEditorialThemeToggle && (
              <button
                type="button"
                onClick={onToggleTheme}
                id="theme-toggle-mobile"
                aria-label={isDark ? (lang === 'es' ? 'Cambiar a modo claro editorial' : 'Switch to light editorial mode') : (lang === 'es' ? 'Cambiar a modo oscuro cinematográfico' : 'Switch to dark cinematic mode')}
                className={`p-2 rounded-sm border transition-colors text-xs cursor-pointer ${
                  !isDark ? 'bg-gold/15 border-gold/40 text-gold' : 'border-white/10 text-stone-400 hover:text-gold'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={isDark ? 'M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z' : 'M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z'} />
                </svg>
              </button>
            )}
            <button
              type="button"
              onClick={toggleLanguage}
              id="language-toggle-mobile"
              aria-label={lang === 'es' ? 'EN — Cambiar a inglés' : 'ES — Switch to Spanish'}
              className="flex items-center gap-1 px-2 py-1.5 rounded-sm border border-white/10 text-stone-300 text-xs font-mono font-semibold"
            >
              <Globe className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{lang === 'es' ? 'EN' : 'ES'}</span>
            </button>
            <button
              type="button"
              ref={mobileToggleRef}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? (lang === 'es' ? 'Cerrar menú' : 'Close menu') : (lang === 'es' ? 'Abrir menú' : 'Open menu')}
              className="inline-flex items-center justify-center p-2 rounded-sm text-stone-400 hover:text-white hover:bg-white/5 focus:outline-none transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu, show/hide based on menu state. */}
      {mobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="lg:hidden bg-[#050505] border-b border-white/5 py-3 px-4 animate-fadeIn max-h-[calc(100vh-5rem)] overflow-y-auto"
          role="menu"
          aria-label={lang === 'es' ? 'Menú de navegación móvil' : 'Mobile navigation menu'}
        >
          <div className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              const isContentItem = contentItems.some((c) => c.id === item.id);
              return (
                <React.Fragment key={item.id}>
                  {isContentItem && item.id === 'blog' && (
                    <p className="px-4 pt-3 pb-1 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-stone-500">
                      {lang === 'es' ? 'Contenido' : 'Content'}
                    </p>
                  )}
                  <a
                    href={getPageHref(item.id)}
                    id={`nav-item-mobile-${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    role="menuitem"
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-4 py-3 rounded-sm text-sm uppercase tracking-widest font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-gold bg-white/5 font-bold border-l-2 border-gold'
                        : 'text-stone-300 hover:text-gold hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <div className="w-1.5 h-1.5 bg-gold rounded-full" aria-hidden="true" />}
                  </a>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
