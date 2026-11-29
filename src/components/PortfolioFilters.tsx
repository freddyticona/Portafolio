/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { Filter, X, ChevronDown, Calendar, Award, Clock } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioFiltersProps {
  lang?: 'es' | 'en';
  items: PortfolioItem[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  category: string;
  year: string;
  status: string;
  searchTerm: string;
}

/** Estado neutro compartido por App, el panel y la grilla. */
export const EMPTY_FILTERS: FilterState = {
  category: 'all',
  year: 'all',
  status: 'all',
  searchTerm: ''
};

export default function PortfolioFilters({ lang = 'es', items, filters, onFilterChange }: PortfolioFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<'category' | 'year' | 'status' | null>(null);

  // Las opciones salen de los proyectos reales, no de listas hardcodeadas
  // (convención de AGENTS.md). Así categorías y años siempre coinciden.
  const categories = useMemo(() => {
    const labels = new Map<string, string>();
    items.forEach(item => {
      if (!labels.has(item.category)) {
        labels.set(item.category, lang === 'es' ? item.categoryLabelEs : item.categoryLabelEn);
      }
    });
    return [
      { id: 'all', label: lang === 'es' ? 'Todos los proyectos' : 'All projects' },
      ...Array.from(labels, ([id, label]) => ({ id, label }))
    ];
  }, [items, lang]);

  const years = useMemo(() => {
    const unique = Array.from(new Set(items.map(item => item.year)));
    return ['all', ...unique.sort((a, b) => b.localeCompare(a))];
  }, [items]);

  const statuses = useMemo(() => [
    { id: 'all', label: lang === 'es' ? 'Todos los estados' : 'All status', icon: null },
    { id: 'case-study', label: lang === 'es' ? 'Casos de estudio' : 'Case studies', icon: Award },
    { id: 'video', label: lang === 'es' ? 'Con video' : 'With video', icon: Clock }
  ], [lang]);

  const setFilter = (key: keyof FilterState, value: string) => onFilterChange({ ...filters, [key]: value });
  const clearAllFilters = () => onFilterChange({ ...EMPTY_FILTERS });

  const activeFilterCount =
    (filters.category !== 'all' ? 1 : 0) +
    (filters.year !== 'all' ? 1 : 0) +
    (filters.status !== 'all' ? 1 : 0) +
    (filters.searchTerm !== '' ? 1 : 0);

  const yearLabel = (year: string) =>
    year === 'all' ? (lang === 'es' ? 'Todos' : 'All') : year;

  return (
    <div className="space-y-4">
      {/* Filter Toggle Button */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/30 rounded-sm text-stone-400 hover:text-gold transition-colors duration-300 text-sm font-mono"
        >
          <Filter className="w-4 h-4" />
          <span>{lang === 'es' ? 'Filtros' : 'Filters'}</span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 bg-gold text-black text-xs font-bold rounded-sm">
              {activeFilterCount}
            </span>
          )}
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-stone-400 hover:text-red-400 transition-colors duration-300"
          >
            <X className="w-3 h-3" />
            <span>{lang === 'es' ? 'Limpiar' : 'Clear'}</span>
          </button>
        )}
      </div>

      {/* Filter Panel */}
      {isOpen && (
        <div className="bg-[#0a0a0a] border border-white/10 rounded-sm p-4 space-y-4 animate-fadeIn">
          {/* Search */}
          <div>
            <label htmlFor="portfolio-panel-search" className="sr-only">{lang === 'es' ? 'Buscar proyectos' : 'Search projects'}</label>
            <input
              id="portfolio-panel-search"
              type="text"
              value={filters.searchTerm}
              onChange={(e) => setFilter('searchTerm', e.target.value)}
              placeholder={lang === 'es' ? 'Buscar proyectos...' : 'Search projects...'}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-sm text-white placeholder-stone-500 text-sm focus:border-gold focus:outline-none transition-colors duration-300"
            />
          </div>

          {/* Category Filter */}
          <div>
            <button
              type="button"
              aria-expanded={expandedSection === 'category'}
              onClick={() => setExpandedSection(expandedSection === 'category' ? null : 'category')}
              className="w-full flex items-center justify-between px-2 py-1.5 text-sm font-mono text-stone-400 hover:text-white transition-colors duration-300"
            >
              <span>{lang === 'es' ? 'Categoría' : 'Category'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expandedSection === 'category' ? 'rotate-180' : ''}`} />
            </button>

            {expandedSection === 'category' && (
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categories.map((cat) => (
                  <button
                    type="button"
                    key={cat.id}
                    aria-pressed={filters.category === cat.id}
                    onClick={() => setFilter('category', cat.id)}
                    className={`px-3 py-1.5 text-xs font-mono rounded-sm transition-colors duration-300 ${
                      filters.category === cat.id
                        ? 'bg-gold text-black font-bold'
                        : 'bg-white/5 text-stone-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Year Filter */}
          <div>
            <button
              type="button"
              aria-expanded={expandedSection === 'year'}
              onClick={() => setExpandedSection(expandedSection === 'year' ? null : 'year')}
              className="w-full flex items-center justify-between px-2 py-1.5 text-sm font-mono text-stone-400 hover:text-white transition-colors duration-300"
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {lang === 'es' ? 'Año' : 'Year'}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expandedSection === 'year' ? 'rotate-180' : ''}`} />
            </button>

            {expandedSection === 'year' && (
              <div className="mt-2 flex flex-wrap gap-2">
                {years.map((year) => (
                  <button
                    type="button"
                    key={year}
                    aria-pressed={filters.year === year}
                    onClick={() => setFilter('year', year)}
                    className={`px-3 py-1.5 text-xs font-mono rounded-sm transition-colors duration-300 ${
                      filters.year === year
                        ? 'bg-gold text-black font-bold'
                        : 'bg-white/5 text-stone-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {yearLabel(year)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Status Filter */}
          <div>
            <button
              type="button"
              aria-expanded={expandedSection === 'status'}
              onClick={() => setExpandedSection(expandedSection === 'status' ? null : 'status')}
              className="w-full flex items-center justify-between px-2 py-1.5 text-sm font-mono text-stone-400 hover:text-white transition-colors duration-300"
            >
              <span>{lang === 'es' ? 'Estado' : 'Status'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expandedSection === 'status' ? 'rotate-180' : ''}`} />
            </button>

            {expandedSection === 'status' && (
              <div className="mt-2 grid grid-cols-2 gap-2">
                {statuses.map((status) => {
                  const Icon = status.icon;
                  return (
                    <button
                      type="button"
                      key={status.id}
                      aria-pressed={filters.status === status.id}
                      onClick={() => setFilter('status', status.id)}
                      className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-mono rounded-sm transition-colors duration-300 ${
                        filters.status === status.id
                          ? 'bg-gold text-black font-bold'
                          : 'bg-white/5 text-stone-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {Icon && <Icon className="w-3.5 h-3.5" aria-hidden="true" />}
                      {status.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Filters Summary */}
          {activeFilterCount > 0 && (
            <div className="pt-3 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {filters.category !== 'all' && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-gold/10 border border-gold/20 rounded-sm text-xs text-gold">
                    {categories.find(c => c.id === filters.category)?.label}
                    <button type="button" aria-label={lang === 'es' ? 'Quitar filtro de categoría' : 'Remove category filter'} onClick={() => setFilter('category', 'all')} className="hover:text-gold-hover">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.year !== 'all' && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-gold/10 border border-gold/20 rounded-sm text-xs text-gold">
                    {filters.year}
                    <button type="button" aria-label={lang === 'es' ? 'Quitar filtro de año' : 'Remove year filter'} onClick={() => setFilter('year', 'all')} className="hover:text-gold-hover">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.status !== 'all' && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-gold/10 border border-gold/20 rounded-sm text-xs text-gold">
                    {statuses.find(s => s.id === filters.status)?.label}
                    <button type="button" aria-label={lang === 'es' ? 'Quitar filtro de estado' : 'Remove status filter'} onClick={() => setFilter('status', 'all')} className="hover:text-gold-hover">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
