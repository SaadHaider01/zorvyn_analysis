export type TransactionType = 'income' | 'expense';

export const CATEGORIES = [
  'Food', 
  'Rent', 
  'Salary', 
  'Travel', 
  'Shopping', 
  'Utilities', 
  'Entertainment', 
  'Freelance'
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: Category;
  type: TransactionType;
  description: string;
  merchantName: string;
}

export type Role = 'Viewer' | 'Admin';

export interface AppState {
  transactions: Transaction[];
  role: Role;
  activeFilters: {
    search: string;
    categories: Category[];
    type: TransactionType | 'all';
    dateRange: string;
    sortBy: 'date' | 'amount';
    sortOrder: 'asc' | 'desc';
  };
}
