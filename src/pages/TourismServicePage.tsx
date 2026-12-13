/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useRef, useState } from 'react';
import { CONTACT_INFO } from '../config';
import { TOURISM_PACKAGES, formatTourismPriceLines } from '../data/tourismPackages';
import { fitTitle, fitDescription } from '../lib/seo';

interface Props {
  lang: 'es' | 'en';
  onChangeLang: (lang: 'es' | 'en') => void;
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

export default function TourismServicePage({ lang, onChangeLang }: Props) {
  const isEs = lang === 'es';
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\D/g, '');
  type GalleryItem = {
    groupId: 'lapaz' | 'valluna' | 'granpoder' | 'coroico' | 'sucre' | 'santacruz' | 'cdm' | 'tipnis';
    thumb480: string;
    thumbSrcSet: string;
    full: string;
    altEs: string;
    altEn: string;
    labelEs: string;
    labelEn: string;
  };
  const galleryItems: GalleryItem[] = [
    // La Paz (grouped: illimani/calle jaen/la paz originals we had earlier + new lapaz assets if any) - keep existing curated ones
    { groupId: 'lapaz', thumb480: '/images/tourism/gal-lapaz-1.webp', thumbSrcSet: '/images/tourism/gal-lapaz-1-800w.webp 800w', full: '/images/tourism/gal-lapaz-1.webp', altEs: 'Vista de La Paz', altEn: 'View of La Paz', labelEs: 'La Paz', labelEn: 'La Paz' },
    { groupId: 'lapaz', thumb480: '/images/tourism/paseo-calle-jaen.webp', thumbSrcSet: '/images/tourism/paseo-calle-jaen-600w.webp 600w, /images/tourism/paseo-calle-jaen-900w.webp 900w', full: '/images/tourism/paseo-calle-jaen.webp', altEs: 'Calle Jaén en La Paz', altEn: 'Calle Jaén in La Paz', labelEs: 'La Paz', labelEn: 'La Paz' },
    { groupId: 'lapaz', thumb480: '/images/tourism/hero-illimani-panoramica.webp', thumbSrcSet: '/images/tourism/hero-illimani-panoramica-1200w.webp 1200w', full: '/images/tourism/hero-illimani-panoramica.webp', altEs: 'Illimani desde La Paz', altEn: 'Illimani from La Paz', labelEs: 'La Paz', labelEn: 'La Paz' },
    { groupId: 'valluna', thumb480: '/images/tourism/gal-vl-2.webp', thumbSrcSet: '/images/tourism/gal-vl-2-800w.webp 800w', full: '/images/tourism/gal-vl-2.webp', altEs: 'Valle de la Luna', altEn: 'Valley of the Moon', labelEs: 'Valle de la Luna', labelEn: 'Valley of the Moon' },
    { groupId: 'granpoder', thumb480: '/images/tourism/galeria-gran-poder.webp', thumbSrcSet: '/images/tourism/galeria-gran-poder-900w.webp 900w', full: '/images/tourism/galeria-gran-poder.webp', altEs: 'Gran Poder, La Paz', altEn: 'Gran Poder, La Paz', labelEs: 'Gran Poder', labelEn: 'Gran Poder' },
    { groupId: 'coroico', thumb480: '/images/tourism/gal-coroico-1.webp', thumbSrcSet: '/images/tourism/gal-coroico-1-600w.webp 600w, /images/tourism/gal-coroico-1-900w.webp 900w', full: '/images/tourism/gal-coroico-1.webp', altEs: 'Paisaje en Coroico', altEn: 'Landscape in Coroico', labelEs: 'Coroico', labelEn: 'Coroico' },
    { groupId: 'sucre', thumb480: '/images/tourism/gal-sucre-2.webp', thumbSrcSet: '/images/tourism/gal-sucre-2-800w.webp 800w', full: '/images/tourism/gal-sucre-2.webp', altEs: 'Sucre, Bolivia', altEn: 'Sucre, Bolivia', labelEs: 'Sucre', labelEn: 'Sucre' },
    { groupId: 'santacruz', thumb480: '/images/tourism/gal-santacruz-2.webp', thumbSrcSet: '/images/tourism/gal-santacruz-2-800w.webp 800w', full: '/images/tourism/gal-santacruz-2.webp', altEs: 'Santa Cruz de la Sierra', altEn: 'Santa Cruz de la Sierra', labelEs: 'Santa Cruz', labelEn: 'Santa Cruz' },
    // Camino de la Muerte (max 5, we have 3)
    { groupId: 'cdm', thumb480: '/images/tourism/gal-cdm-1-480w.webp', thumbSrcSet: '/images/tourism/gal-cdm-1-480w.webp 480w, /images/tourism/gal-cdm-1-900w.webp 900w', full: '/images/tourism/gal-cdm-1-full.webp', altEs: 'Camino de la Muerte, Bolivia', altEn: 'Death Road, Bolivia', labelEs: 'Camino de la Muerte', labelEn: 'Death Road' },
    { groupId: 'cdm', thumb480: '/images/tourism/gal-cdm-2-480w.webp', thumbSrcSet: '/images/tourism/gal-cdm-2-480w.webp 480w, /images/tourism/gal-cdm-2-900w.webp 900w', full: '/images/tourism/gal-cdm-2-full.webp', altEs: 'Camino de la Muerte, Bolivia', altEn: 'Death Road, Bolivia', labelEs: 'Camino de la Muerte', labelEn: 'Death Road' },
    { groupId: 'cdm', thumb480: '/images/tourism/gal-cdm-3-480w.webp', thumbSrcSet: '/images/tourism/gal-cdm-3-480w.webp 480w, /images/tourism/gal-cdm-3-800w.webp 800w', full: '/images/tourism/gal-cdm-3-full.webp', altEs: 'Camino de la Muerte, Bolivia', altEn: 'Death Road, Bolivia', labelEs: 'Camino de la Muerte', labelEn: 'Death Road' },
    // TIPNIS (6 exist, leave out one => use first 5: gal-tipnis-1..5)
    { groupId: 'tipnis', thumb480: '/images/tourism/gal-tipnis-1-480w.webp', thumbSrcSet: '/images/tourism/gal-tipnis-1-480w.webp 480w, /images/tourism/gal-tipnis-1-900w.webp 900w', full: '/images/tourism/gal-tipnis-1-full.webp', altEs: 'TIPNIS, selva de Bolivia', altEn: 'TIPNIS rainforest, Bolivia', labelEs: 'TIPNIS, selva', labelEn: 'TIPNIS rainforest' },
    { groupId: 'tipnis', thumb480: '/images/tourism/gal-tipnis-2-480w.webp', thumbSrcSet: '/images/tourism/gal-tipnis-2-480w.webp 480w, /images/tourism/gal-tipnis-2-900w.webp 900w', full: '/images/tourism/gal-tipnis-2-full.webp', altEs: 'TIPNIS, selva de Bolivia', altEn: 'TIPNIS rainforest, Bolivia', labelEs: 'TIPNIS, selva', labelEn: 'TIPNIS rainforest' },
    { groupId: 'tipnis', thumb480: '/images/tourism/gal-tipnis-3-480w.webp', thumbSrcSet: '/images/tourism/gal-tipnis-3-480w.webp 480w, /images/tourism/gal-tipnis-3-900w.webp 900w', full: '/images/tourism/gal-tipnis-3-full.webp', altEs: 'TIPNIS, selva de Bolivia', altEn: 'TIPNIS rainforest, Bolivia', labelEs: 'TIPNIS, selva', labelEn: 'TIPNIS rainforest' },
    { groupId: 'tipnis', thumb480: '/images/tourism/gal-tipnis-4-480w.webp', thumbSrcSet: '/images/tourism/gal-tipnis-4-480w.webp 480w, /images/tourism/gal-tipnis-4-900w.webp 900w', full: '/images/tourism/gal-tipnis-4-full.webp', altEs: 'TIPNIS, selva de Bolivia', altEn: 'TIPNIS rainforest, Bolivia', labelEs: 'TIPNIS, selva', labelEn: 'TIPNIS rainforest' },
    { groupId: 'tipnis', thumb480: '/images/tourism/gal-tipnis-5-480w.webp', thumbSrcSet: '/images/tourism/gal-tipnis-5-480w.webp 480w, /images/tourism/gal-tipnis-5-900w.webp 900w', full: '/images/tourism/gal-tipnis-5-full.webp', altEs: 'TIPNIS, selva de Bolivia', altEn: 'TIPNIS rainforest, Bolivia', labelEs: 'TIPNIS, selva', labelEn: 'TIPNIS rainforest' },
  ];
  const groupLabels: Record<string, { es: string; en: string }> = {
    all: { es: 'Todos', en: 'All' },
    lapaz: { es: 'La Paz', en: 'La Paz' },
    valluna: { es: 'Valle de la Luna', en: 'Valley of the Moon' },
    granpoder: { es: 'Gran Poder', en: 'Gran Poder' },
    cdm: { es: 'Camino de la Muerte', en: 'Death Road' },
    tipnis: { es: 'TIPNIS, selva', en: 'TIPNIS rainforest' },
    coroico: { es: 'Coroico', en: 'Coroico' },
    sucre: { es: 'Sucre', en: 'Sucre' },
    santacruz: { es: 'Santa Cruz', en: 'Santa Cruz' },
  };
  const [galFilter, setGalFilter] = useState<string>('all');
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const galRef = useRef<HTMLDivElement>(null);

  const canonicalEs = 'https://freddydev.net/servicios/turismo';
  const canonicalEn = 'https://freddydev.net/en/tourism';
  const url = isEs ? canonicalEs : canonicalEn;

  useEffect(() => {
    const title = fitTitle(isEs ? 'Turistas y creadores de contenido en Bolivia | Freddy Ticona' : 'Tourists and content creators in Bolivia | Freddy Ticona');
    const desc = fitDescription(isEs ? 'Sesiones de foto y video para turistas y creadores en Bolivia: photo walks, reels y contenido en todo el país. Escríbeme con tu fecha.' : 'Photo and video sessions for tourists and creators in Bolivia: photo walks, reels and content across the country. Message me with your date.');
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = url;
    const alternates: Array<[string, string]> = [['es', canonicalEs], ['en', canonicalEn], ['x-default', canonicalEs]];
    alternates.forEach(([code, href]) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`) as HTMLLinkElement | null;
      if (!link) { link = document.createElement('link'); link.rel = 'alternate'; link.setAttribute('hreflang', code); document.head.appendChild(link); }
      link.href = href;
    });
  }, [isEs, url]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.querySelector('.turismo');
    const apply = () => { if (root) root.classList.toggle('reduce-motion', mq.matches); };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const waBase = `https://wa.me/${waNumber}`;
  const waGeneral = `${waBase}?text=${encodeURIComponent(isEs ? 'Hola Freddy, visito Bolivia el ___ y me interesa el paquete ___.' : "Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ___ package.")}`;

  const pkgPaseo = TOURISM_PACKAGES.find(p => p.id === 'foto-paseo-la-paz')!;
  const pkgReel = TOURISM_PACKAGES.find(p => p.id === 'reel-viajero')!;
  const pkgSinDron = TOURISM_PACKAGES.find(p => p.id === 'creator-day-sin-dron')!;
  const pkgConDron = TOURISM_PACKAGES.find(p => p.id === 'creator-day-con-dron')!;
  const pkgExp = TOURISM_PACKAGES.find(p => p.id === 'expedicion-titicaca-uyuni')!;

  const waFor = (title: string) => `${waBase}?text=${encodeURIComponent(isEs ? `Hola Freddy, visito Bolivia el ___ y me interesa el paquete ${title}.` : `Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ${title} package.`)}`;

  const filteredGallery = galFilter === 'all' ? galleryItems : galleryItems.filter(g => g.groupId === galFilter);
  const scrollGallery = (dir: number) => {
    if (!galRef.current) return;
    galRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };
  const openLightbox = (idx: number) => setLbIndex(idx);
  const closeLightbox = () => setLbIndex(null);
  const lbPrev = () => setLbIndex(i => (i == null || filteredGallery.length === 0) ? i : (i - 1 + filteredGallery.length) % filteredGallery.length);
  const lbNext = () => setLbIndex(i => (i == null || filteredGallery.length === 0) ? i : (i + 1) % filteredGallery.length);
  useEffect(() => {
    if (lbIndex == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lbPrev();
      if (e.key === 'ArrowRight') lbNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lbIndex, filteredGallery.length]);
  const onLbTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onLbTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) { if (dx < 0) lbNext(); else lbPrev(); }
    touchStartX.current = null;
  };

  return (
    <div className="turismo">
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600;800&display=swap');
.turismo{--tn:#0b0b0c;--tc:#f4efe6;--to:#e2b33c;--tr:#d8482f;background:var(--tn);color:var(--tc);font:17px/1.6 Inter,sans-serif;overflow-x:hidden}
.turismo *{box-sizing:border-box}
.turismo h1,.turismo h2,.turismo h3,.turismo .turismo-big{font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;line-height:1.02}
.turismo img{display:block;width:100%;height:100%;object-fit:cover}
.turismo .t-wrap{max-width:1200px;margin:auto;padding:0 22px}
.turismo .t-nav{display:flex;justify-content:flex-end;padding:16px 22px 0;max-width:1200px;margin:auto}
.turismo .t-lang{display:inline-flex;border:1px solid rgba(244,239,230,.35);border-radius:4px;overflow:hidden}
.turismo .t-lang button{background:transparent;color:var(--tc);border:0;padding:8px 14px;font:700 12px/1 Inter,sans-serif;cursor:pointer;letter-spacing:.08em}
.turismo .t-lang button.on{background:var(--to);color:#111}
.turismo .t-hero{position:relative;height:92vh;min-height:560px;max-height:860px;overflow:hidden}
.turismo .t-hero>img{object-position:center 42%;animation:tzoom 18s ease-out forwards}
@keyframes tzoom{from{transform:scale(1.08)}to{transform:scale(1)}}
.turismo .t-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 48%,rgba(11,11,12,.6) 70%,var(--tn))}
.turismo .t-hero .t-wrap{position:absolute;z-index:1;left:0;right:0;bottom:36px}
.turismo h1{font-size:clamp(48px,9vw,128px)}
.turismo h1 span{color:var(--to)}
.turismo .t-row{display:flex;flex-wrap:wrap;gap:18px;align-items:center;justify-content:space-between;margin-top:16px}
.turismo .t-row p{max-width:520px;font-size:18px}
.turismo .t-btn{display:inline-block;background:var(--to);color:#111;font-weight:800;text-decoration:none;padding:15px 28px;border-radius:50px;transition:transform .2s}
.turismo .t-btn:hover{transform:translateY(-3px)}
.turismo .t-tira{background:var(--tr);transform:rotate(-1.5deg) scale(1.03);overflow:hidden;white-space:nowrap;padding:12px 0;margin:20px 0}
.turismo .t-tira div{display:inline-block;animation:tmarquee 25s linear infinite;font-size:26px;font-family:Anton,Impact,sans-serif;text-transform:uppercase}
@keyframes tmarquee{to{transform:translateX(-50%)}}
.turismo section{padding:80px 0}
.turismo h2{font-size:clamp(38px,6vw,76px);margin-bottom:34px}
.turismo .t-posters{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.turismo .t-p{position:relative;height:620px;border-radius:18px;overflow:hidden;color:#fff;text-decoration:none;display:block}
.turismo .t-p img{transition:transform .6s}
.turismo .t-p:hover img{transform:scale(1.06)}
.turismo .t-p:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(0,0,0,.92))}
.turismo .t-p .t-pc{position:absolute;z-index:1;left:24px;right:24px;bottom:24px}
.turismo .t-p h3{font-size:34px;margin-bottom:6px}
.turismo .t-precio{font-family:Anton,Impact,sans-serif;font-size:44px;color:var(--to)}
.turismo .t-tag{position:absolute;z-index:1;top:16px;left:16px;background:var(--to);color:#111;font-weight:800;font-size:13px;padding:5px 14px;border-radius:30px;font-family:Inter,sans-serif;text-transform:none}
.turismo .t-extra{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:18px}
.turismo .t-extra a{border:1px solid #444;border-radius:18px;padding:26px;color:var(--tc);text-decoration:none;display:block}
.turismo .t-extra h3{font-size:28px;font-family:Anton,Impact,sans-serif;text-transform:uppercase}
.turismo .t-extra .t-precio{font-family:Anton,Impact,sans-serif;font-size:36px}
.turismo .t-nota{display:block;margin-top:28px;opacity:.85;font-size:15px}
.turismo .t-galeria-sec{padding-top:0}
.turismo .t-galeria{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 22px 18px;-webkit-overflow-scrolling:touch}
.turismo .t-galeria::-webkit-scrollbar{height:6px}
.turismo .t-galeria::-webkit-scrollbar-thumb{background:#444;border-radius:3px}
.turismo .t-fig{position:relative;flex:0 0 min(78vw,380px);height:500px;border-radius:14px;overflow:hidden;scroll-snap-align:center;margin:0;cursor:pointer}
.turismo .t-fig img{width:100%;height:100%;object-fit:cover}
.turismo .t-fig figcaption{position:absolute;left:14px;bottom:10px;font:32px Anton,Impact,sans-serif;text-transform:uppercase;text-shadow:0 2px 12px #000;color:#fff}
.turismo .t-claro{background:var(--c);color:#151515}
.turismo .t-sobre{display:grid;grid-template-columns:1.2fr 1fr;gap:48px;align-items:center}
.turismo .t-sobre figure{height:480px;flex:none;margin:0;border-radius:14px;overflow:hidden}
.turismo .t-sobre figure img{object-position:75% center}
.turismo .t-sobre h2,.turismo .t-claro h2{color:#151515}
.turismo .t-pasos{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:60px}
.turismo .t-pasos div{font-size:17px}
.turismo .t-pasos b{display:block;font:60px Anton,Impact,sans-serif;color:var(--tr);line-height:1}
.turismo .t-fin{text-align:center;padding:80px 0}
.turismo .t-fin h2{color:var(--c)}
.turismo .t-lb{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;padding:20px;cursor:pointer}
.turismo .t-lb img{max-width:min(1100px,95vw);max-height:90vh;width:auto;height:auto;object-fit:contain}
.turismo .t-lb span{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);color:#fff;font:24px Anton,Impact,sans-serif;text-transform:uppercase}
.turismo .t-lb-close{position:absolute;top:16px;right:20px;background:none;border:0;color:#fff;font-size:40px;cursor:pointer;line-height:1}
.turismo .t-wa-fixed{position:fixed;bottom:90px;right:16px;z-index:50;display:none;align-items:center;gap:8px;background:#25D366;color:#111;font-weight:800;text-decoration:none;padding:12px 18px;border-radius:999px;box-shadow:0 4px 20px rgba(0,0,0,.4)}
@media(max-width:800px){
.turismo .t-posters,.turismo .t-extra,.turismo .t-sobre,.turismo .t-pasos{grid-template-columns:1fr}
.turismo .t-p{height:520px}
.turismo .t-sobre figure{height:340px}
.turismo section{padding:56px 0}
.turismo .t-hero{height:80vh}
.turismo .t-hero>img{object-position:55% center}
.turismo .t-wa-fixed{display:inline-flex}
}
@media(prefers-reduced-motion:reduce){.turismo *{animation:none!important;transition:none!important}}
`}</style>

      <div className="t-nav" role="navigation" aria-label="Idioma">
        <div className="t-lang">
          <button type="button" className={isEs ? 'on' : ''} onClick={() => onChangeLang('es')} aria-pressed={isEs}>ES</button>
          <button type="button" className={!isEs ? 'on' : ''} onClick={() => onChangeLang('en')} aria-pressed={!isEs}>EN</button>
        </div>
      </div>

      <header className="t-hero">
        <img src="/images/tourism/hero-illimani-panoramica.webp" alt={isEs ? 'Paisaje de Bolivia con el nevado Illimani' : 'Bolivia landscape with Illimani snow peak'} loading="eager" />
        <div className="t-wrap">
          <h1>{isEs ? (<>{'Tu viaje por '}<span>Bolivia</span>{','}<br />en fotos y video</>) : (<>{'Your trip through '}<span>Bolivia</span>{','}<br />in photos and video</>)}</h1>
          <div className="t-row">
            <p>{isEs ? 'Disponible para sesiones en todo Bolivia. Escríbeme con tu fecha.' : 'Available for sessions across Bolivia. Message me with your date.'}</p>
            <a className="t-btn" href="#paquetes-turismo">{isEs ? 'Ver paquetes' : 'See packages'}</a>
          </div>
        </div>
      </header>

      <div className="t-tira" aria-hidden="true"><div>{isEs ? 'Bolivia · Illimani · Uyuni · Salar · Selva · Ciudades · Bolivia · Illimani · Uyuni · Salar · Selva · Ciudades · ' : 'Bolivia · Illimani · Uyuni · Salar · Salt flats · Jungle · Cities · Bolivia · Illimani · Uyuni · Salar · Salt flats · Jungle · Cities · '}</div></div>

      <section id="paquetes-turismo"><div className="t-wrap">
        <h2>{isEs ? 'Elige tu experiencia' : 'Choose your experience'}</h2>
        <div className="t-posters">
          <a className="t-p" href="#reserva-turismo" onClick={(e)=>{e.preventDefault();window.open(waFor(isEs?pkgPaseo.titleEs:pkgPaseo.titleEn),'_blank','noopener,noreferrer');}}>
            <img src="/images/tourism/paseo-calle-jaen.webp" alt={isEs?'Retrato en una calle colonial':'Portrait on a colonial street'} style={{objectPosition:'60% 60%'}} />
            <span className="t-tag">{isEs?'PRINCIPAL':'FEATURED'}</span>
            <div className="t-pc"><h3>{isEs?pkgPaseo.titleEs:pkgPaseo.titleEn}</h3><p>{isEs?'3 horas · 40 fotos editadas · teleférico y centro':'3 hours · 40 edited photos · cable car and downtown'}</p>{(() => { const pl = formatTourismPriceLines(pkgPaseo,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}</div>
          </a>
          <a className="t-p" href="#reserva-turismo" onClick={(e)=>{e.preventDefault();window.open(waFor(isEs?pkgReel.titleEs:pkgReel.titleEn),'_blank','noopener,noreferrer');}}>
            <img src="/images/tourism/reel-gran-poder.webp" alt={isEs?'Retrato con bailarines de morenada':'Portrait with morenada dancers'} style={{objectPosition:'center 15%'}} />
            <div className="t-pc"><h3>{isEs?pkgReel.titleEs:pkgReel.titleEn}</h3><p>{isEs?'Medio día · 1 reel vertical · 20 fotos':'Half day · 1 vertical reel · 20 photos'}</p>{(() => { const pl = formatTourismPriceLines(pkgReel,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}</div>
          </a>
          <a className="t-p" href="#reserva-turismo" onClick={(e)=>{e.preventDefault();window.open(waFor(isEs?pkgSinDron.titleEs:pkgSinDron.titleEn),'_blank','noopener,noreferrer');}}>
            <img src="/images/tourism/valle-luna-copos.webp" alt={isEs?'Sesión en el Valle de la Luna':'Session at Valley of the Moon'} style={{objectPosition:'22% center'}} />
            <div className="t-pc"><h3>{isEs?pkgSinDron.titleEs:pkgSinDron.titleEn}</h3><p>{isEs?'1 día · 3 reels · 50 fotos · material en bruto':'1 day · 3 reels · 50 photos · raw footage/material'}</p>{(() => { const pl = formatTourismPriceLines(pkgSinDron,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}</div>
          </a>
        </div>
        <div className="t-extra">
          <a href="#reserva-turismo" onClick={(e)=>{e.preventDefault();window.open(waFor(isEs?pkgConDron.titleEs:pkgConDron.titleEn),'_blank','noopener,noreferrer');}}>
            <h3>{isEs?pkgConDron.titleEs:pkgConDron.titleEn}</h3>
            <p>{isEs?'3 reels, 50 fotos y material en bruto. Tomas aéreas sujetas a autorización DGAC.':'3 reels, 50 photos and raw footage/material. Aerial shots subject to DGAC authorization.'}</p>
            {(() => { const pl = formatTourismPriceLines(pkgConDron,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}
          </a>
          <a href="#reserva-turismo" onClick={(e)=>{e.preventDefault();window.open(waFor(isEs?pkgExp.titleEs:pkgExp.titleEn),'_blank','noopener,noreferrer');}}>
            <h3>{isEs?pkgExp.titleEs:pkgExp.titleEn}</h3>
            <p>{isEs?'Contenido audiovisual a medida.':'Custom audiovisual content.'}</p>
            {(() => { const pl = formatTourismPriceLines(pkgExp,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}
          </a>
        </div>
        <small className="t-nota">{isEs?'Precios "desde". Transporte, entradas y alimentación no incluidos. El dron depende de autorización, ubicación y clima.':'“From” prices. Transport, entrance fees and meals not included. Drone depends on authorization, location and weather.'}</small>
      </div></section>

      <section className="t-galeria-sec">
        <div className="t-wrap"><h2>{isEs?'Lugares':'Places'}</h2></div>
        <div className="t-wrap" style={{display:'flex',flexWrap:'wrap',gap:'8px',marginBottom:'18px'}}>
          {(['all','lapaz','valluna','granpoder','cdm','tipnis','coroico','sucre','santacruz'] as const).map(k => (
            <button key={k} type="button" onClick={() => setGalFilter(k)} style={{padding:'8px 14px',borderRadius:'999px',border:'1px solid rgba(244,239,230,.35)',background: galFilter===k?'var(--to)':'transparent',color: galFilter===k?'#111':'var(--tc)',cursor:'pointer',fontWeight:700,fontSize:'13px'}}>{isEs?groupLabels[k].es:groupLabels[k].en}</button>
          ))}
        </div>
        <div style={{position:'relative'}}>
          <button type="button" aria-label={isEs?'Anterior':'Previous'} onClick={()=>scrollGallery(-1)} style={{position:'absolute',left:'8px',top:'40%',zIndex:2,background:'rgba(0,0,0,.6)',color:'#fff',border:'none',borderRadius:'50%',width:'40px',height:'40px',cursor:'pointer',display:'none'}} className="t-gal-arrow">‹</button>
          <div className="t-galeria" ref={galRef}>
            {filteredGallery.map((g, i) => (
              <figure className="t-fig" key={g.groupId+'-'+i} onClick={()=>openLightbox(i)} role="button" tabIndex={0} onKeyDown={(e)=>{if(e.key==='Enter'||e.key===' ')openLightbox(i);}}>
                <img src={g.thumb480} srcSet={g.thumbSrcSet} sizes="(max-width:800px) 78vw, 380px" alt={isEs?g.altEs:g.altEn} loading="lazy" decoding="async" />
                <figcaption>{isEs?g.labelEs:g.labelEn}</figcaption>
              </figure>
            ))}
          </div>
          <button type="button" aria-label={isEs?'Siguiente':'Next'} onClick={()=>scrollGallery(1)} style={{position:'absolute',right:'8px',top:'40%',zIndex:2,background:'rgba(0,0,0,.6)',color:'#fff',border:'none',borderRadius:'50%',width:'40px',height:'40px',cursor:'pointer',display:'none'}} className="t-gal-arrow">›</button>
        </div>
        <div className="t-wrap"><small className="t-nota">{isEs?'Sesiones y fotografía en todo Bolivia; coordinamos destinos y cotización según tu viaje.':'Sessions and photography across Bolivia; we coordinate destinations and pricing based on your trip.'}</small></div>
      </section>

      <section className="t-claro"><div className="t-wrap">
        <div className="t-sobre">
          <figure><img src="/images/tourism/about-illimani-sentado.webp" alt={isEs?'Freddy Ticona con el Illimani al fondo':'Freddy Ticona with Illimani behind'} /></figure>
          <div><h2>{isEs?'Hola, soy Freddy':'Hi, I am Freddy'}</h2><p style={{fontSize:'1.1rem',lineHeight:1.7}}>{isEs?'Realizador audiovisual en La Paz. Acompaño a viajeros y creadores para que se lleven fotos y videos listos para sus redes.':'Audiovisual creator in La Paz. I help travelers and creators take home photos and videos ready for their social media.'}</p></div>
        </div>
        <div className="t-pasos">
          <div><b>1</b>{isEs?'Elige tu paquete.':'Choose your package.'}</div>
          <div><b>2</b>{isEs?'Escríbeme con tu fecha.':'Message me with your date.'}</div>
          <div><b>3</b>{isEs?'Coordinamos el recorrido y salimos a grabar.':'We plan the route and go shoot.'}</div>
        </div>
      </div></section>

      <section className="t-wrap" style={{paddingBottom:'28px'}}>
        <h2 style={{marginBottom:'20px'}}>{isEs ? 'Preguntas frecuentes de viajeros' : 'Traveler FAQ'}</h2>
        <div style={{display:'grid',gap:'12px',maxWidth:'780px'}}>
          {[
            {
              qEs: '¿Cómo puedo pagar si vengo del exterior?',
              qEn: 'How can I pay if I am visiting from abroad?',
              aEs: 'Acepto efectivo en bolivianos o dólares, QR bancario local, PayPal y Wise. Coordinamos el método más cómodo para ti al reservar tu fecha.',
              aEn: 'I accept cash (BOB or USD), local bank QR, PayPal, and Wise. We confirm the easiest payment method when booking your date.',
            },
            {
              qEs: '¿En cuánto tiempo recibo mis fotos y reels editados?',
              qEn: 'How fast will I receive my edited photos and reels?',
              aEs: 'Entre 24 y 48 horas por enlace privado de Google Drive en alta resolución, para que puedas publicar antes de seguir tu viaje.',
              aEn: 'Within 24 to 48 hours via a private high-resolution Google Drive link, ready to post before your next flight.',
            },
            {
              qEs: '¿Qué pasa si llueve o necesito aclimatarme a la altura?',
              qEn: 'What if it rains or I need time to adjust to the altitude?',
              aEs: 'En La Paz (3,600 m) el clima cambia rápido y la altura se siente los primeros días. Reprogramamos el horario sin costo adicional según pronóstico y tu ritmo.',
              aEn: 'In La Paz (3,600 m) weather shifts quickly and altitude takes a day or two. We reschedule flexibly at no extra fee based on forecast and your pace.',
            },
          ].map((faq, idx) => (
            <details key={idx} style={{border:'1px solid rgba(244,239,230,.18)',borderRadius:'4px',padding:'14px 18px',background:'rgba(255,255,255,.03)'}}>
              <summary style={{cursor:'pointer',fontWeight:700,color:'var(--tc)',fontSize:'15px'}}>
                {isEs ? faq.qEs : faq.qEn}
              </summary>
              <p style={{marginTop:'10px',marginBottom:0,fontSize:'14px',lineHeight:1.65,opacity:0.9,color:'var(--tc)'}}>
                {isEs ? faq.aEs : faq.aEn}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="t-wrap" style={{paddingBottom:'40px'}}>
        <p style={{textAlign:'center',color:'var(--tc)'}}>
          <a href={isEs?'/turismo-bolivia':'/en/bolivia-travel'} style={{color:'var(--to)',textDecoration:'underline',fontWeight:700}}>
            {isEs?'Explorar guías de fotografía y turismo en Bolivia →':'Explore Bolivia travel & photo guides →'}
          </a>
        </p>
      </section>
      <section className="t-fin" id="reserva-turismo"><div className="t-wrap">
        <h2 style={{color:'var(--tc)'}}>{isEs?'¿Cuándo llegas a La Paz?':'When are you arriving in La Paz?'}</h2>
        <a className="t-btn" href={waGeneral} target="_blank" rel="noopener noreferrer">{isEs?'Escribir por WhatsApp':'Message on WhatsApp'}</a>
        {!isEs && <p style={{marginTop:'20px',opacity:.9,maxWidth:'560px',marginLeft:'auto',marginRight:'auto'}}>I speak Spanish. We can chat in English by WhatsApp using a translator.</p>}
      </div></section>

      <a className="t-wa-fixed" href={waGeneral} target="_blank" rel="noopener noreferrer" aria-label={isEs?'Escribir por WhatsApp':'Message on WhatsApp'}>WhatsApp</a>

      {lbIndex != null && filteredGallery[lbIndex] && (
        <div className="t-lb" role="dialog" aria-modal="true" onClick={closeLightbox} onTouchStart={onLbTouchStart} onTouchEnd={onLbTouchEnd}>
          <button className="t-lb-close" type="button" onClick={closeLightbox} aria-label={isEs?'Cerrar':'Close'}>×</button>
          <button type="button" aria-label={isEs?'Anterior':'Previous'} onClick={(e)=>{e.stopPropagation();lbPrev();}} style={{position:'absolute',left:'12px',top:'50%',transform:'translateY(-50%)',background:'rgba(0,0,0,.6)',color:'#fff',border:'none',borderRadius:'50%',width:'44px',height:'44px',fontSize:'28px',cursor:'pointer'}}>‹</button>
          <img src={filteredGallery[lbIndex].full} alt={isEs?filteredGallery[lbIndex].altEs:filteredGallery[lbIndex].altEn} onClick={(e)=>e.stopPropagation()} />
          <button type="button" aria-label={isEs?'Siguiente':'Next'} onClick={(e)=>{e.stopPropagation();lbNext();}} style={{position:'absolute',right:'12px',top:'50%',transform:'translateY(-50%)',background:'rgba(0,0,0,.6)',color:'#fff',border:'none',borderRadius:'50%',width:'44px',height:'44px',fontSize:'28px',cursor:'pointer'}}>›</button>
          <span>{isEs?filteredGallery[lbIndex].labelEs:filteredGallery[lbIndex].labelEn}</span>
        </div>
      )}
    </div>
  );
}
