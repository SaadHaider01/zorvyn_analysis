import React from 'react';
import { Search, Filter, Calendar, ListFilter, SortAsc, SortDesc } from 'lucide-react';
import { useFilters } from '../hooks/useFilters';
import { CATEGORIES } from '../types';
import type { Category } from '../types';
import { clsx } from 'clsx';

export const TransactionFilters: React.FC = () => {
  const { filters, setSearch, setCategories, setType, setDateRange, setSortBy, setSortOrder, resetFilters } = useFilters();

  const handleCategoryToggle = (cat: Category) => {
    const newCategories = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    setCategories(newCategories);
  };

  return (
    <div className="glass-card p-6 mb-8 space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search transactions, merchants, categories..." 
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Sorting */}
        <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 overflow-hidden">
          <button 
            onClick={() => setSortBy('date')}
            className={clsx(
              "px-4 py-2 text-sm font-medium rounded-lg transition-all",
              filters.sortBy === 'date' ? "bg-accent text-white" : "text-slate-400 hover:text-white"
            )}
          >
            Date
          </button>
          <button 
            onClick={() => setSortBy('amount')}
            className={clsx(
              "px-4 py-2 text-sm font-medium rounded-lg transition-all",
              filters.sortBy === 'amount' ? "bg-accent text-white" : "text-slate-400 hover:text-white"
            )}
          >
            Amount
          </button>
          <div className="w-px bg-white/10 mx-1 self-stretch my-1" />
          <button 
            onClick={() => setSortOrder(filters.sortOrder === 'asc' ? 'desc' : 'asc')}
            className="px-3 py-2 text-slate-400 hover:text-white rounded-lg transition-all"
          >
            {filters.sortOrder === 'asc' ? <SortAsc size={18} /> : <SortDesc size={18} />}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/5">
        {/* Type Filter */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <ListFilter size={14} /> Type:
          </span>
          <div className="flex bg-white/5 rounded-lg p-1">
            {['all', 'income', 'expense'].map((t) => (
              <button
                key={t}
                onClick={() => setType(t as any)}
                className={clsx(
                  "px-3 py-1.5 text-xs font-semibold rounded-md transition-all",
                  filters.type === t ? "bg-white/10 text-white" : "text-slate-500 hover:text-white"
                )}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Date Range Filter */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} /> Range:
          </span>
          <select 
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-accent/50"
            value={filters.dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="all">All Time</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="3m">Last 3 Months</option>
            <option value="6m">Last 6 Months</option>
          </select>
        </div>

        {/* Category Multi-select */}
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 mr-1">
            <Filter size={14} /> Categories:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryToggle(cat)}
              className={clsx(
                "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all",
                filters.categories.includes(cat) 
                  ? "bg-accent/20 border-accent text-accent" 
                  : "bg-white/5 border-white/10 text-slate-500 hover:border-white/30"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <button 
          onClick={resetFilters}
          className="text-xs font-bold text-slate-500 hover:text-white transition-colors"
        >
          Reset All
        </button>
      </div>
    </div>
  );
};
