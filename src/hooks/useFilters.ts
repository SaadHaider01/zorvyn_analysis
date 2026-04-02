import { useAppContext } from '../context/AppContext';
import type { Category, TransactionType } from '../types';

export const useFilters = () => {
  const { filters, setFilters } = useAppContext();

  const setSearch = (search: string) => {
    setFilters(prev => ({ ...prev, search }));
  };

  const setCategories = (categories: Category[]) => {
    setFilters(prev => ({ ...prev, categories }));
  };

  const setType = (type: TransactionType | 'all') => {
    setFilters(prev => ({ ...prev, type }));
  };

  const setDateRange = (dateRange: string) => {
    setFilters(prev => ({ ...prev, dateRange }));
  };

  const setSortBy = (sortBy: 'date' | 'amount') => {
    setFilters(prev => ({ ...prev, sortBy }));
  };

  const setSortOrder = (sortOrder: 'asc' | 'desc') => {
    setFilters(prev => ({ ...prev, sortOrder }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      categories: [],
      type: 'all',
      dateRange: 'all',
      sortBy: 'date',
      sortOrder: 'desc'
    });
  };

  return {
    filters,
    setSearch,
    setCategories,
    setType,
    setDateRange,
    setSortBy,
    setSortOrder,
    resetFilters
  };
};
