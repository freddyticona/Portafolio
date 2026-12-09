/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CONTACT_INFO } from '../config';
import { TOURISM_PACKAGES, formatTourismPriceLines } from '../data/tourismPackages';
import elegidasManifest from '../data/elegidasManifest.json';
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
  const waNumber = CONTACT_INFO.phoneNumber.replace(/\\D/g, '');
  type ElegidaItem = { card: string; full: string };
  type GalGroup = { id: string; labelEs: string; labelEn: string; photos: ElegidaItem[] };
  const GROUP_LABELS: Record<string, { es: string; en: string }> = {
    lapaz: { es: 'La Paz', en: 'La Paz' },
    cdm: { es: 'Camino de la Muerte', en: 'Death Road' },
    coroico: { es: 'Coroico', en: 'Coroico' },
    tipnis: { es: 'TIPNIS, selva', en: 'TIPNIS rainforest' },
    granpoder: { es: 'Gran Poder', en: 'Gran Poder' },
    santacruz: { es: 'Santa Cruz', en: 'Santa Cruz' },
    sucre: { es: 'Sucre', en: 'Sucre' },
  };
  const galGroups: GalGroup[] = useMemo(() => {
    const raw = elegidasManifest as Array<{ group: string; card: string; full: string }>;
    const map = new Map<string, ElegidaItem[]>();
    for (const item of raw) {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group)!.push({ card: item.card, full: item.full });
    }
    const order = ['lapaz', 'granpoder', 'coroico', 'cdm', 'tipnis', 'sucre', 'santacruz'];
    const result: GalGroup[] = [];
    for (const id of order) {
      const photos = map.get(id);
      if (photos && photos.length > 0) {
        const lbl = GROUP_LABELS[id] || { es: id, en: id };
        result.push({ id, labelEs: lbl.es, labelEn: lbl.en, photos });
      }
    }
    for (const [id, photos] of map.entries()) {
      if (!order.includes(id) && photos.length > 0) {
        const lbl = GROUP_LABELS[id] || { es: id, en: id };
        result.push({ id, labelEs: lbl.es, labelEn: lbl.en, photos });
      }
    }
    return result;
  }, []);
  const [galPhotoIndex, setGalPhotoIndex] = useState<Record<string, number>>({});
  const galPhotoIndexRef = useRef<Record<string, number>>({});
  const [lbOpen, setLbOpen] = useState<{ groupId: string; photoIdx: number } | null>(null);
  const galTrackRef = useRef<HTMLDivElement>(null);
  const galPausedRef = useRef(false);
  const galFadeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  // Rotate photos inside each group every 4s with crossfade
  const [galFadingTo, setGalFadingTo] = useState<Record<string, number | null>>({});
  useEffect(() => {
    galPhotoIndexRef.current = galPhotoIndex;
  }, [galPhotoIndex]);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const id = setInterval(() => {
      const prev = galPhotoIndexRef.current;
      const fadingTargets: Record<string, number | null> = {};
      for (const g of galGroups) {
        if (g.photos.length <= 1) continue;
        const cur = prev[g.id] ?? 0;
        const nxt = (cur + 1) % g.photos.length;
        fadingTargets[g.id] = nxt;
      }
      if (Object.keys(fadingTargets).length > 0) {
        setGalFadingTo(fadingTargets);
        if (galFadeTimeoutRef.current) clearTimeout(galFadeTimeoutRef.current);
        galFadeTimeoutRef.current = setTimeout(() => {
          const old = galPhotoIndexRef.current;
          const committed = { ...old };
          for (const g of galGroups) {
            if (g.photos.length <= 1) continue;
            const cur = old[g.id] ?? 0;
            committed[g.id] = (cur + 1) % g.photos.length;
          }
          galPhotoIndexRef.current = committed;
          setGalPhotoIndex(committed);
          setGalFadingTo({});
          galFadeTimeoutRef.current = null;
        }, 520);
      }
    }, 4000);
    return () => {
      clearInterval(id);
      if (galFadeTimeoutRef.current) {
        clearTimeout(galFadeTimeoutRef.current);
        galFadeTimeoutRef.current = null;
      }
    };
  }, [galGroups]);

  // Auto-scroll groups carousel continuously (very slow) left->right, seamless loop
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    let rafId = 0;
    let last = performance.now();
    let acc: number | null = null;
    const speed = 0.12; // px per ms, very slow
    const step = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      const el = galTrackRef.current;
      if (!el) {
        rafId = requestAnimationFrame(step);
        return;
      }
      if (galPausedRef.current) {
        acc = el.scrollLeft;
        rafId = requestAnimationFrame(step);
        return;
      }
      if (acc == null) acc = el.scrollLeft;
      const half = el.scrollWidth / 2;
      if (half > 10) {
        acc += speed * dt;
        if (acc >= half) {
          acc -= half;
        }
        el.scrollLeft = acc;
      } else {
        acc = el.scrollLeft;
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [galGroups.length]);

  const openLb = (groupId: string, photoIdx: number) => setLbOpen({ groupId, photoIdx });
  const closeLb = () => setLbOpen(null);
  const lbGroup = lbOpen ? galGroups.find(g => g.id === lbOpen.groupId) : null;
  const lbPrev = () => {
    if (!lbOpen || !lbGroup || lbGroup.photos.length === 0) return;
    setLbOpen({ groupId: lbOpen.groupId, photoIdx: (lbOpen.photoIdx - 1 + lbGroup.photos.length) % lbGroup.photos.length });
  };
  const lbNext = () => {
    if (!lbOpen || !lbGroup || lbGroup.photos.length === 0) return;
    setLbOpen({ groupId: lbOpen.groupId, photoIdx: (lbOpen.photoIdx + 1) % lbGroup.photos.length });
  };
  useEffect(() => {
    if (!lbOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') lbPrev();
      if (e.key === 'ArrowRight') lbNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lbOpen, lbGroup]);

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
.turismo .t-pkg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:24px;margin-top:24px}
.turismo .t-pkg-card{background:#1a1a1c;border:1px solid #333;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;font-size:16px}
.turismo .t-pkg-card img{width:100%;height:220px;object-fit:cover}
.turismo .t-pkg-card .t-pkg-body{padding:20px;flex:1;display:flex;flex-direction:column;gap:10px}
.turismo .t-pkg-card h3{font-size:28px;font-family:Anton,Impact,sans-serif;text-transform:uppercase;margin:0;color:var(--tc)}
.turismo .t-pkg-card .t-pkg-ideal{color:var(--to);font-weight:700}
.turismo .t-pkg-card ul{margin:0;padding-left:20px}
.turismo .t-pkg-card .t-precio{font-family:Anton,Impact,sans-serif;font-size:36px;color:var(--to);margin-top:auto}
.turismo .t-pkg-card .t-pkg-btn{display:inline-block;margin-top:12px;background:var(--to);color:#111;font-weight:800;text-decoration:none;padding:12px 20px;border-radius:50px;text-align:center}
.turismo .t-nota{display:block;margin-top:28px;opacity:.85;font-size:15px}
.turismo .t-galeria-sec{padding-top:0}
.turismo .t-galeria{display:flex;gap:14px;overflow-x:auto;padding:0 22px 18px;-webkit-overflow-scrolling:touch}
.turismo .t-galeria::-webkit-scrollbar{height:6px}
.turismo .t-galeria::-webkit-scrollbar-thumb{background:#444;border-radius:3px}
.turismo .t-fig{position:relative;flex:0 0 min(78vw,380px);height:500px;border-radius:14px;overflow:hidden;margin:0;cursor:pointer}
.turismo .t-fig img{width:100%;height:100%;object-fit:cover}
.turismo .t-fig .t-img-layer{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.turismo .t-fig .t-img-base{position:relative;width:100%;height:100%;object-fit:cover}
@keyframes tFadeIn{from{opacity:0}to{opacity:1}}
.turismo .t-fig .t-fade-in{animation:tFadeIn .5s ease forwards}
.turismo .t-fig figcaption{position:absolute;left:14px;bottom:10px;font:32px Anton,Impact,sans-serif;text-transform:uppercase;text-shadow:0 2px 12px #000;color:#fff}
.turismo .t-claro{background:#f4efe6;color:#151515}
.turismo .t-sobre{display:grid;grid-template-columns:1.2fr 1fr;gap:48px;align-items:center}
.turismo .t-sobre figure{height:480px;flex:none;margin:0;border-radius:14px;overflow:hidden}
.turismo .t-sobre figure img{object-position:75% center}
.turismo .t-sobre h2,.turismo .t-claro h2{color:#151515}
.turismo .t-pasos{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:60px}
.turismo .t-pasos div{font-size:17px;color:#151515}
.turismo .t-pasos b{display:block;font:60px Anton,Impact,sans-serif;color:var(--tr);line-height:1}
.turismo .t-fin{text-align:center;padding:80px 0}
.turismo .t-fin h2{color:var(--tc)}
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
@media(prefers-reduced-motion:reduce){
.turismo *{animation:none!important;transition:none!important}
.turismo .t-galeria{scroll-snap-type:x mandatory}
.turismo .t-fig{scroll-snap-align:center}
}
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
        <p style={{maxWidth:'900px',fontSize:'16px'}}>{isEs?'Los paquetes son en La Paz; otros destinos en Bolivia se cotizan aparte.':'Packages are in La Paz; other destinations in Bolivia are quoted separately.'}</p>
        <div className="t-pkg-grid">
          <div className="t-pkg-card">
            <img src="/images/tourism/about-illimani-sentado.webp" alt={isEs?'Freddy con el Illimani de fondo':'Freddy with Illimani in the background'} style={{objectPosition:'75% center'}} />
            <div className="t-pkg-body">
              <h3>{isEs?pkgPaseo.titleEs:pkgPaseo.titleEn}</h3>
              <p className="t-pkg-ideal">{isEs?'Ideal para: quien quiere buenas fotos de su viaje.':'Ideal for: anyone who wants great photos of their trip.'}</p>
              <p><strong>{isEs?'Duración':'Duration'}:</strong> {isEs?pkgPaseo.durationEs:pkgPaseo.durationEn}</p>
              <p><strong>{isEs?'Recibes':'You get'}:</strong></p>
              <ul>{(isEs?pkgPaseo.includesEs:pkgPaseo.includesEn).map((it,i)=><li key={i}>{it}</li>)}</ul>
              <p><strong>{isEs?'Entrega':'Delivery'}:</strong> {isEs?'Sin editar, el mismo día; editado, en 2 a 3 días.':'Unedited same day; edited in 2–3 days.'}</p>
              {(() => { const pl = formatTourismPriceLines(pkgPaseo,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}
              <a className="t-pkg-btn" href={waFor(isEs?pkgPaseo.titleEs:pkgPaseo.titleEn)} target="_blank" rel="noopener noreferrer">{isEs?'Reservar por WhatsApp':'Book on WhatsApp'}</a>
            </div>
          </div>
          <div className="t-pkg-card">
            <img src="/images/tourism/reel-gran-poder.webp" alt={isEs?'Retrato con bailarines de morenada':'Portrait with morenada dancers'} style={{objectPosition:'center 15%'}} />
            <div className="t-pkg-body">
              <h3>{isEs?pkgReel.titleEs:pkgReel.titleEn}</h3>
              <p className="t-pkg-ideal">{isEs?'Ideal para: quien quiere un video corto para redes.':'Ideal for: anyone who wants a short video for social media.'}</p>
              <p><strong>{isEs?'Duración':'Duration'}:</strong> {isEs?pkgReel.durationEs:pkgReel.durationEn}</p>
              <p><strong>{isEs?'Recibes':'You get'}:</strong></p>
              <ul>{(isEs?pkgReel.includesEs:pkgReel.includesEn).map((it,i)=><li key={i}>{it}</li>)}</ul>
              <p><strong>{isEs?'Entrega':'Delivery'}:</strong> {isEs?'Sin editar, el mismo día; editado, en 2 a 3 días.':'Unedited same day; edited in 2–3 days.'}</p>
              {(() => { const pl = formatTourismPriceLines(pkgReel,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}
              <a className="t-pkg-btn" href={waFor(isEs?pkgReel.titleEs:pkgReel.titleEn)} target="_blank" rel="noopener noreferrer">{isEs?'Reservar por WhatsApp':'Book on WhatsApp'}</a>
            </div>
          </div>
          <div className="t-pkg-card">
            <img src="/images/tourism/valle-luna-copos.webp" alt={isEs?'Sesión en el Valle de la Luna':'Session at Valley of the Moon'} style={{objectPosition:'22% center'}} />
            <div className="t-pkg-body">
              <h3>{isEs?pkgSinDron.titleEs:pkgSinDron.titleEn}</h3>
              <p className="t-pkg-ideal">{isEs?'Ideal para: creadores que necesitan varias piezas.':'Ideal for: creators who need several pieces of content.'}</p>
              <p><strong>{isEs?'Duración':'Duration'}:</strong> {isEs?pkgSinDron.durationEs:pkgSinDron.durationEn}</p>
              <p><strong>{isEs?'Recibes':'You get'}:</strong></p>
              <ul>{(isEs?pkgSinDron.includesEs:pkgSinDron.includesEn).map((it,i)=><li key={i}>{it}</li>)}</ul>
              <p><strong>{isEs?'Entrega':'Delivery'}:</strong> {isEs?'Sin editar, el mismo día; editado, en 2 a 3 días.':'Unedited same day; edited in 2–3 days.'}</p>
              {(() => { const pl = formatTourismPriceLines(pkgSinDron,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}
              <a className="t-pkg-btn" href={waFor(isEs?pkgSinDron.titleEs:pkgSinDron.titleEn)} target="_blank" rel="noopener noreferrer">{isEs?'Reservar por WhatsApp':'Book on WhatsApp'}</a>
            </div>
          </div>
          <div className="t-pkg-card">
            <div className="t-pkg-body" style={{paddingTop:'20px'}}>
              <h3>{isEs?pkgConDron.titleEs:pkgConDron.titleEn}</h3>
              <p className="t-pkg-ideal">{isEs?'Ideal para: sumar tomas aéreas, sujetas a autorización.':'Ideal for: adding aerial shots, subject to authorization.'}</p>
              <p><strong>{isEs?'Duración':'Duration'}:</strong> {isEs?pkgConDron.durationEs:pkgConDron.durationEn}</p>
              <p><strong>{isEs?'Recibes':'You get'}:</strong></p>
              <ul>{(isEs?pkgConDron.includesEs:pkgConDron.includesEn).map((it,i)=><li key={i}>{it}</li>)}</ul>
              <p><strong>{isEs?'Entrega':'Delivery'}:</strong> {isEs?'Sin editar, el mismo día; editado, en 2 a 3 días.':'Unedited same day; edited in 2–3 days.'}</p>
              <p style={{fontSize:'14px',opacity:0.9}}>{isEs?'Tomas aéreas sujetas a autorización DGAC.':'Aerial shots subject to DGAC authorization.'}</p>
              {(() => { const pl = formatTourismPriceLines(pkgConDron,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}
              <a className="t-pkg-btn" href={waFor(isEs?pkgConDron.titleEs:pkgConDron.titleEn)} target="_blank" rel="noopener noreferrer">{isEs?'Reservar por WhatsApp':'Book on WhatsApp'}</a>
            </div>
          </div>
          <div className="t-pkg-card">
            <div className="t-pkg-body" style={{paddingTop:'20px'}}>
              <h3>{isEs?pkgExp.titleEs:pkgExp.titleEn}</h3>
              <p className="t-pkg-ideal">{isEs?'Ideal para: viaje a medida.':'Ideal for: a custom trip.'}</p>
              <p><strong>{isEs?'Duración':'Duration'}:</strong> {isEs?pkgExp.durationEs:pkgExp.durationEn}</p>
              <p><strong>{isEs?'Recibes':'You get'}:</strong></p>
              <ul>{(isEs?pkgExp.includesEs:pkgExp.includesEn).map((it,i)=><li key={i}>{it}</li>)}</ul>
              <p><strong>{isEs?'Entrega':'Delivery'}:</strong> {isEs?'Plazo a coordinar.':'Timeline to be agreed.'}</p>
              {(() => { const pl = formatTourismPriceLines(pkgExp,lang); return <><p className="t-precio">{pl.primary}{pl.secondary ? <><br/><span style={{fontSize:"0.65em",opacity:0.85}}>{pl.secondary}</span></> : null}</p>{!pl.isQuote && <p style={{fontSize:"12px",opacity:0.8,marginTop:"4px"}}>{pl.note}</p>}</>; })()}
              <a className="t-pkg-btn" href={waFor(isEs?pkgExp.titleEs:pkgExp.titleEn)} target="_blank" rel="noopener noreferrer">{isEs?'Reservar por WhatsApp':'Book on WhatsApp'}</a>
            </div>
          </div>
        </div>
        <small className="t-nota">{isEs?'Los paquetes son en La Paz; otros destinos en Bolivia se cotizan aparte. Transporte, entradas y alimentación no incluidos. El dron depende de autorización, ubicación y clima.':'Packages are in La Paz; other destinations in Bolivia are quoted separately. Transport, entrance fees and meals not included. Drone depends on authorization, location and weather.'}</small>
      </div></section>

            <section className="t-galeria-sec">
        <div className="t-wrap"><h2>{isEs?'Lugares':'Places'}</h2></div>
        <div
          style={{position:'relative'}}
          onMouseEnter={() => { galPausedRef.current = true; }}
          onMouseLeave={() => { galPausedRef.current = false; }}
          onTouchStart={() => { galPausedRef.current = true; }}
          onTouchEnd={() => { galPausedRef.current = false; }}
        >
          <div className="t-galeria" ref={galTrackRef}>
            {[...galGroups, ...galGroups].map((g, idx) => {
              const photoIdx = galPhotoIndex[g.id] ?? 0;
              const photo = g.photos[photoIdx] || g.photos[0];
              return (
                <figure
                  className="t-fig"
                  key={g.id + '-' + idx}
                  onClick={() => openLb(g.id, photoIdx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openLb(g.id, photoIdx); }}
                >
                  <div style={{position:'relative',width:'100%',height:'100%'}}>
                  <img className="t-img-base" src={g.photos[photoIdx].card} alt={isEs ? g.labelEs : g.labelEn} loading="lazy" decoding="async" />
                  {galFadingTo[g.id] != null && (
                    <img className="t-img-layer t-fade-in" src={g.photos[galFadingTo[g.id]!].card} alt={isEs ? g.labelEs : g.labelEn} loading="lazy" decoding="async" />
                  )}
                </div>
                  <figcaption>{isEs ? g.labelEs : g.labelEn}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
        <div className="t-wrap"><small className="t-nota">{isEs?'Sesiones y fotograf\u00eda en todo Bolivia; coordinamos destinos y cotizaci\u00f3n seg\u00fan tu viaje.':'Sessions and photography across Bolivia; we coordinate destinations and pricing based on your trip.'}</small></div>
      </section>

      <section className="t-claro"><div className="t-wrap">
        <div className="t-sobre">
          <figure><img src="/images/tourism/about-illimani-sentado.webp" alt={isEs?'Freddy Ticona con el Illimani al fondo':'Freddy Ticona with Illimani behind'} /></figure>
          <div>
            <h2>{isEs?'Tu fotógrafo y camarógrafo de viaje':'Your travel photographer and videographer'}</h2>
            <p style={{fontSize:'1.1rem',lineHeight:1.7}}>{isEs?'Soy Freddy, creador de contenido audiovisual freelance. Te acompaño en tu recorrido, te tomo fotos y grabo videos para tus redes sociales. Tú disfrutas el viaje; yo me ocupo de la cámara.':'I\'m Freddy, a freelance audiovisual content creator. I join you on your trip, take photos and record videos for your social media. You enjoy the journey; I handle the camera.'}</p>
            <p style={{marginTop:'16px',fontWeight:700,fontSize:'1.05rem'}}>{isEs?'Entrega rápida: material sin editar el mismo día. Material editado en 2 a 3 días.':'Fast delivery: unedited material the same day. Edited material in 2 to 3 days.'}</p>
          </div>
        </div>
        <div className="t-pasos">
          <div><b>1</b>{isEs?'Elige tu paquete.':'Choose your package.'}</div>
          <div><b>2</b>{isEs?'Escríbeme con tu fecha.':'Message me with your date.'}</div>
          <div><b>3</b>{isEs?'Coordinamos el recorrido y salimos a grabar.':'We plan the route and go shoot.'}</div>
        </div>
      </div></section>

      <section className="t-wrap" style={{paddingBottom:'40px'}}>
        <p style={{textAlign:'center',color:'var(--tc)'}}>
          <a href={isEs?'/turismo-bolivia':'/en/bolivia-travel'} style={{color:'var(--to)',textDecoration:'underline'}}>
            {isEs?'Ver guías de turismo en Bolivia':'Read Bolivia travel guides'}
          </a>
        </p>
      </section>
      <section className="t-fin" id="reserva-turismo"><div className="t-wrap">
        <h2 style={{color:'var(--tc)'}}>{isEs?'¿Cuándo llegas a Bolivia?':'When are you arriving in Bolivia?'}</h2>
        <a className="t-btn" href={waGeneral} target="_blank" rel="noopener noreferrer">{isEs?'Escribir por WhatsApp':'Message on WhatsApp'}</a>
        {!isEs && <p style={{marginTop:'20px',opacity:.9,maxWidth:'560px',marginLeft:'auto',marginRight:'auto'}}>I speak Spanish. We can chat in English by WhatsApp using a translator.</p>}
      </div></section>

      <a className="t-wa-fixed" href={waGeneral} target="_blank" rel="noopener noreferrer" aria-label={isEs?'Escribir por WhatsApp':'Message on WhatsApp'}>WhatsApp</a>

            {lbOpen && lbGroup && lbGroup.photos[lbOpen.photoIdx] && (
        <div className="t-lb" role="dialog" aria-modal="true" onClick={closeLb}>
          <button className="t-lb-close" type="button" onClick={closeLb} aria-label={isEs?'Cerrar':'Close'}>x</button>
          <button type="button" aria-label={isEs?'Anterior':'Previous'} onClick={(e)=>{e.stopPropagation();lbPrev();}} style={{position:'absolute',left:'12px',top:'50%',transform:'translateY(-50%)',background:'rgba(0,0,0,.6)',color:'#fff',border:'none',borderRadius:'50%',width:'44px',height:'44px',fontSize:'28px',cursor:'pointer'}}>&lt;</button>
          <img src={lbGroup.photos[lbOpen.photoIdx].full} alt={isEs?lbGroup.labelEs:lbGroup.labelEn} onClick={(e)=>e.stopPropagation()} />
          <button type="button" aria-label={isEs?'Siguiente':'Next'} onClick={(e)=>{e.stopPropagation();lbNext();}} style={{position:'absolute',right:'12px',top:'50%',transform:'translateY(-50%)',background:'rgba(0,0,0,.6)',color:'#fff',border:'none',borderRadius:'50%',width:'44px',height:'44px',fontSize:'28px',cursor:'pointer'}}>&gt;</button>
          <span>{isEs?lbGroup.labelEs:lbGroup.labelEn}</span>
        </div>
      )}
    </div>
  );
}
