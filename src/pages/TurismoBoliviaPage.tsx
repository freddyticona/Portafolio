import React, { Suspense, lazy, useEffect } from 'react';
import { BlogPost, PageId } from '../types';
import { TranslationT } from '../types.translation';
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

interface TurismoBoliviaPageProps {
  lang: 'es' | 'en';
  t: TranslationT;
  blogPosts: BlogPost[];
  activeBlogPostId: string | null;
  setActiveBlogPostId: (id: string | null) => void;
  handleArticleClick: (post: BlogPost, page?: PageId) => void;
}

export default function TurismoBoliviaPage({
  lang,
  t,
  blogPosts,
  activeBlogPostId,
  setActiveBlogPostId,
  handleArticleClick,
}: TurismoBoliviaPageProps) {
  const isDev = import.meta.env.DEV;
  const allTurismo = blogPosts.filter(p => p.categoryEs === 'Turismo en Bolivia');
  const turismoPosts = allTurismo
    .filter(p => isDev || !p.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const activePost = activeBlogPostId
    ? blogPosts.find(p => p.id === activeBlogPostId) ?? null
    : null;

  useEffect(() => {
    if (activePost) {
      if (!isDev && activePost.draft) return;
      updateArticleMetaTags(activePost, lang, 'turismo-bolivia');
    } else {
      updateMetaTags('turismo-bolivia', lang);
    }
  }, [activePost?.id, lang, isDev]);

  const listingPath = lang === 'en' ? '/en/bolivia-travel' : '/turismo-bolivia';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12 animate-fadeIn">
      {activePost ? (
        (!isDev && activePost.draft) ? (
          <div className="text-center py-16 space-y-4">
            <p className="text-stone-400">{lang === 'es' ? 'Artículo no disponible.' : 'Article not available.'}</p>
            <button
              type="button"
              onClick={() => { setActiveBlogPostId(null); window.history.pushState(null, '', listingPath); }}
              className="text-gold underline"
            >
              {lang === 'es' ? 'Volver' : 'Back'}
            </button>
          </div>
        ) : (
          <Suspense fallback={<LoadingFallback />}>
            {isDev && activePost.draft && (
              <div className="mb-4 px-4 py-2 bg-amber-900/40 border border-amber-500/50 text-amber-200 text-sm font-mono rounded">
                {lang === 'es' ? 'BORRADOR (solo visible en desarrollo)' : 'DRAFT (dev only)'}
              </div>
            )}
            <BlogDetail
              post={activePost}
              lang={lang}
              t={t}
              allPosts={blogPosts}
              onBack={() => {
                setActiveBlogPostId(null);
                window.history.pushState(null, '', listingPath);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigate={(p) => handleArticleClick(p, 'turismo-bolivia')}
            />
          </Suspense>
        )
      ) : (
        <div className="space-y-10">
          <div className="text-center space-y-3">
            <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest">
              {lang === 'es' ? 'Turismo en Bolivia' : 'Bolivia Travel'}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
              {lang === 'es' ? 'Turismo en Bolivia' : 'Bolivia Travel Guides'}
            </h1>
            <p className="max-w-2xl mx-auto text-sm text-stone-400 leading-relaxed font-light">
              {lang === 'es'
                ? 'Guías prácticas para viajar y fotografiar en Bolivia: lugares, consejos y rutas.'
                : 'Practical guides to travel and photograph in Bolivia: places, tips and routes.'}
            </p>
          </div>
          {turismoPosts.length === 0 ? (
            <div className="text-center py-16 bg-white/[0.01] border border-white/5 rounded-sm space-y-3">
              <p className="text-stone-400 text-sm font-semibold">
                {lang === 'es' ? 'Próximamente nuevas guías de turismo.' : 'More travel guides coming soon.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {turismoPosts.map((post) => (
                <Suspense key={post.id} fallback={<LoadingFallback />}>
                  <div className="relative">
                    {isDev && post.draft && (
                      <span className="absolute top-2 right-2 z-10 px-2 py-1 text-[10px] font-mono bg-amber-900/80 text-amber-200 border border-amber-500/50 rounded">
                        BORRADOR
                      </span>
                    )}
                    <BlogCard
                      post={post}
                      lang={lang}
                      t={t}
                      onClick={() => handleArticleClick(post, 'turismo-bolivia')}
                    />
                  </div>
                </Suspense>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="pb-8" />
    </div>
  );
}
