import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { Transaction, Role, Category, TransactionType } from '../types';
import { mockTransactions } from '../data/mockTransactions';
import toast from 'react-hot-toast';

interface Filters {
  search: string;
  categories: Category[];
  type: TransactionType | 'all';
  dateRange: string;
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

interface AppContextType {
  transactions: Transaction[];
  role: Role;
  filters: Filters;
  setRole: (role: Role) => void;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  filteredTransactions: Transaction[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_TRANSACTIONS = 'finance_dashboard_transactions';
const STORAGE_KEY_ROLE = 'finance_dashboard_role';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TRANSACTIONS);
      return saved ? JSON.parse(saved) : mockTransactions;
    } catch (error) {
      console.error('Failed to parse transactions from localStorage:', error);
      return mockTransactions;
    }
  });

  const [role, setRoleState] = useState<Role>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ROLE);
      return (saved as Role) || 'Viewer';
    } catch (error) {
      return 'Viewer';
    }
  });

  const [filters, setFilters] = useState<Filters>({
    search: '',
    categories: [],
    type: 'all',
    dateRange: 'all',
    sortBy: 'date',
    sortOrder: 'desc'
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ROLE, role);
  }, [role]);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    toast.success(`Switched to ${newRole} mode`, {
      style: {
        background: '#1E293B',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)'
      }
    });
  };

  const addTransaction = (newTx: Omit<Transaction, 'id'>) => {
    if (role !== 'Admin') return;
    const transaction: Transaction = {
      ...newTx,
      id: Math.random().toString(36).substring(2, 9)
    };
    setTransactions(prev => [transaction, ...prev]);
    toast.success('Transaction added successfully');
  };

  const updateTransaction = (updatedTx: Transaction) => {
    if (role !== 'Admin') return;
    setTransactions(prev => prev.map(tx => tx.id === updatedTx.id ? updatedTx : tx));
    toast.success('Transaction updated');
  };

  const deleteTransaction = (id: string) => {
    if (role !== 'Admin') return;
    setTransactions(prev => prev.filter(tx => tx.id !== id));
    toast.success('Transaction deleted');
  };

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(tx => {
        const matchesSearch = 
          tx.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          tx.merchantName.toLowerCase().includes(filters.search.toLowerCase()) ||
          tx.category.toLowerCase().includes(filters.search.toLowerCase());
        
        const matchesCategory = filters.categories.length === 0 || filters.categories.includes(tx.category);
        const matchesType = filters.type === 'all' || tx.type === filters.type;
        
        // Date range filtering (simplified for now)
        let matchesDate = true;
        const txDate = new Date(tx.date);
        const now = new Date();
        if (filters.dateRange === '7d') {
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(now.getDate() - 7);
          matchesDate = txDate >= sevenDaysAgo;
        } else if (filters.dateRange === '30d') {
          const thirtyDaysAgo = new Date();
          thirtyDaysAgo.setDate(now.getDate() - 30);
          matchesDate = txDate >= thirtyDaysAgo;
        } else if (filters.dateRange === '3m') {
          const threeMonthsAgo = new Date();
          threeMonthsAgo.setMonth(now.getMonth() - 3);
          matchesDate = txDate >= threeMonthsAgo;
        } else if (filters.dateRange === '6m') {
          const sixMonthsAgo = new Date();
          sixMonthsAgo.setMonth(now.getMonth() - 6);
          matchesDate = txDate >= sixMonthsAgo;
        }

        return matchesSearch && matchesCategory && matchesType && matchesDate;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'date') {
          const dateA = new Date(a.date).getTime();
          const dateB = new Date(b.date).getTime();
          return filters.sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
        } else {
          return filters.sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
        }
      });
  }, [transactions, filters]);

  return (
    <AppContext.Provider value={{
      transactions,
      role,
      filters,
      setRole,
      setFilters,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      filteredTransactions
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
