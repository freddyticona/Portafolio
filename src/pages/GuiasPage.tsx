import React, { Suspense, lazy, useState, useMemo, useEffect } from 'react';
import { BlogPost, PageId } from '../types';
import { TranslationT } from '../types.translation';
import { BookOpen, FileText, Search, ArrowRight } from 'lucide-react';
import { updateArticleMetaTags, updateMetaTags } from '../lib/seo';

const BlogCard = lazy(() => import('../components/BlogCard'));
const BlogDetail = lazy(() => import('../components/BlogDetail'));

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="skeleton w-full h-32 rounded" aria-busy="true" aria-label="Cargando..." />
    </div>
  );
}

interface GuiasPageProps {
  lang: 'es' | 'en';
  t: TranslationT;
  blogPosts: BlogPost[];
  activeBlogPostId: string | null;
  setActiveBlogPostId: (id: string | null) => void;
  handleArticleClick: (post: BlogPost, page?: PageId) => void;
}

export default function GuiasPage({
  lang,
  t,
  blogPosts,
  activeBlogPostId,
  setActiveBlogPostId,
  handleArticleClick,
}: GuiasPageProps) {
  const guiasPosts = blogPosts
    .filter(p => p.categoryEs === 'Guías y Trámites')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const activePost = activeBlogPostId
    ? blogPosts.find(p => p.id === activeBlogPostId) ?? null
    : null;

  // Meta tags: la guía abierta debe tener su propio título, descripción y canonical
  useEffect(() => {
    if (activePost) {
      updateArticleMetaTags(activePost, lang, 'guias');
    } else {
      updateMetaTags('guias', lang);
    }
  }, [activePost?.id, lang]);

  // Agrupar por entidad/institución para que se vea la variedad de guías
  const groups = useMemo(() => {
    const groups: { title: string; posts: BlogPost[] }[] = [];
    const groupTitle = (post: BlogPost): string => {
      // Se comparan ambos idiomas para que el agrupamiento sea idéntico en ES y EN.
      const lower = `${post.titleEs} ${post.titleEn}`.toLowerCase();
      const has = (...terms: string[]) => terms.some(term => lower.includes(term));
      const hasWord = (word: string) => new RegExp(`\\b${word}\\b`).test(lower);
      if (has('bono', 'bonus', 'subsidio', 'subsidy', 'prenatal', 'azurduy', 'juancito')) return lang === 'es' ? 'Bonos y Subsidios' : 'Bonuses & Subsidies';
      if (has('segip', 'cédula', 'cedula', 'identity card', 'id card')) return lang === 'es' ? 'SEGIP · Identidad' : 'SEGIP · Identity';
      if (has('soat', 'ruat', 'licencia de conducir', 'vehicular', 'tránsito', 'transito', 'multa', 'placa', 'driver', 'traffic', 'vehicle', 'license plate')) return lang === 'es' ? 'Vehículos y Tránsito' : 'Vehicles & Traffic';
      if (has('pasaporte', 'visa', 'apostilla', 'extranjero', 'passport', 'apostille', 'foreign')) return lang === 'es' ? 'Migración y Documentos Internacionales' : 'Migration & International Documents';
      if (has('antecedente', 'penal', 'policial', 'background check', 'criminal record', 'police record')) return lang === 'es' ? 'Antecedentes y Seguridad' : 'Background Checks & Safety';
      if (has('matrimonio', 'defunción', 'defuncion', 'nacimiento', 'marriage', 'birth', 'death certificate', 'civil registry')) return lang === 'es' ? 'Registro Civil (SERECÍ)' : 'Civil Registry (SERECÍ)';
      if (has('gestora', 'aporte', 'pensión', 'pension', 'jubilación', 'jubilacion', 'contribution', 'retirement')) return lang === 'es' ? 'Pensiones y Aportes' : 'Pensions & Contributions';
      if (has('discapacidad', 'salud', 'disability', 'health')) return lang === 'es' ? 'Salud y Discapacidad' : 'Health & Disability';
      if (has('empresa', 'marca', 'senapi', 'funcionamiento', 'sep-re', 're-iva', 'impuesto', 'company', 'trademark', 'business license', 'tax') || hasWord('nit')) return lang === 'es' ? 'Negocios y Tributación' : 'Business & Taxation';
      if (has('firma digital', 'facturación electrónica', 'facturacion electronica', 'adsib', 'digital signature', 'electronic invoic')) return lang === 'es' ? 'Trámites Digitales' : 'Digital Procedures';
      if (has('aguinaldo', 'salario', 'sueldo', 'laboral', 'empleador', 'trabajador', 'wage', 'salary', 'labour', 'labor law', 'employer', 'payroll')) return lang === 'es' ? 'Trabajo y Salarios' : 'Work & Wages';
      return lang === 'es' ? 'Otros trámites' : 'Other procedures';
    };
    for (const post of guiasPosts) {
      const t = groupTitle(post);
      const g = groups.find(g => g.title === t);
      if (g) g.posts.push(post);
      else groups.push({ title: t, posts: [post] });
    }
    return groups;
  }, [guiasPosts, lang]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredGroups = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map(g => ({ ...g, posts: g.posts.filter(p => {
        const t = (lang === 'es' ? p.titleEs : p.titleEn).toLowerCase();
        const e = (lang === 'es' ? p.excerptEs : p.excerptEn).toLowerCase();
        return t.includes(q) || e.includes(q);
      }) }))
      .filter(g => g.posts.length > 0);
  }, [groups, searchTerm, lang]);

  const totalGuides = guiasPosts.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12 animate-fadeIn">

      {activePost ? (
        <Suspense fallback={<LoadingFallback />}>
          <BlogDetail
            post={activePost}
            lang={lang}
            t={t}
            allPosts={blogPosts}
            onBack={() => {
              setActiveBlogPostId(null);
              window.history.pushState(null, '', '/guias');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={(p) => handleArticleClick(p, 'guias')}
          />
        </Suspense>
      ) : (
        <div className="space-y-10">
          <div className="text-center space-y-3">
            <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
              {lang === 'es' ? 'Guías y Trámites' : 'Guides & Procedures'}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
              {lang === 'es' ? 'Guías de Trámites Bolivia' : 'Bolivia Procedures Guide'}
            </h1>
            <p className="max-w-2xl mx-auto text-sm text-stone-400 leading-relaxed font-light">
              {lang === 'es'
                ? `Trámites explicados paso a paso: requisitos, costos actualizados y enlaces oficiales. ${totalGuides} guías disponibles.`
                : `Step-by-step procedures: requirements, updated costs and official links. ${totalGuides} guides available.`}
            </p>
            <a
              href="/blog"
              className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 border border-gold/30 hover:border-gold hover:bg-gold/10 text-gold text-[11px] font-mono font-bold uppercase tracking-widest rounded-sm transition-all duration-300"
            >
              {lang === 'es' ? 'Ver artículos del blog' : 'Read blog articles'}
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Contador + buscador */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-stone-400 bg-white/[0.02] border border-white/10 rounded-sm px-4 py-2">
              <BookOpen className="w-4 h-4 text-gold" />
              <span>
                {lang === 'es'
                  ? `${totalGuides} guías en ${groups.length} categorías`
                  : `${totalGuides} guides in ${groups.length} categories`}
              </span>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={lang === 'es' ? 'Buscar trámite...' : 'Search procedure...'}
                className="w-full pl-9 pr-3 py-2 bg-black/60 border border-white/10 rounded-sm text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-gold transition-colors"
              />
            </div>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="text-center py-16 bg-white/[0.01] border border-white/5 rounded-sm space-y-3">
              <FileText className="w-8 h-8 text-stone-600 mx-auto" />
              <p className="text-stone-400 text-sm font-semibold">
                {lang === 'es' ? 'No se encontraron guías con ese criterio.' : 'No guides found matching your criteria.'}
              </p>
            </div>
          ) : (
            filteredGroups.map((group) => (
              <div key={group.title}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/20 px-3 py-1 rounded-sm">
                    {group.title}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
                  <span className="text-[10px] font-mono text-stone-500">{group.posts.length}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {group.posts.map((post) => (
                    <Suspense key={post.id} fallback={<LoadingFallback />}>
                      <BlogCard
                        post={post}
                        lang={lang}
                        t={t}
                        onClick={() => handleArticleClick(post, 'guias')}
                      />
                    </Suspense>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <div className="pb-8" />
    </div>
  );
}
