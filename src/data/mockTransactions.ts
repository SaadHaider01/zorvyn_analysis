import { subMonths, subDays, format } from 'date-fns';
import type { Transaction, Category } from '../types';

const categories: Category[] = [
  'Food',
  'Rent',
  'Salary',
  'Travel',
  'Shopping',
  'Utilities',
  'Entertainment',
  'Freelance'
];

const merchants: Record<Category, string[]> = {
  Food: ['Whole Foods', 'Uber Eats', 'Starbucks', 'Chipotle', 'Sweetgreen'],
  Rent: ['Modern Living LLC', 'City Apartments'],
  Salary: ['TechCorp Inc.', 'Zorvyn'],
  Travel: ['Delta Airlines', 'Uber', 'Airbnb', 'Expedia'],
  Shopping: ['Amazon', 'Apple Store', 'Nike', 'Zara'],
  Utilities: ['Electric Co.', 'Water Dept', 'Verizon', 'Comcast'],
  Entertainment: ['Netflix', 'Spotify', 'AMC Theatres', 'Steam'],
  Freelance: ['Upwork', 'Fiverr', 'Direct Client']
};

const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const now = new Date();

  // Ensure at least one salary per month for the last 6 months
  for (let i = 0; i < 6; i++) {
    const monthDate = subMonths(now, i);
    
    // Salary
    transactions.push({
      id: `salary-${i}`,
      date: format(new Date(monthDate.getFullYear(), monthDate.getMonth(), 1), 'yyyy-MM-dd'),
      amount: 150000,
      category: 'Salary',
      type: 'income',
      description: 'Monthly Salary',
      merchantName: 'TechCorp Inc.'
    });

    // Rent
    transactions.push({
      id: `rent-${i}`,
      date: format(new Date(monthDate.getFullYear(), monthDate.getMonth(), 2), 'yyyy-MM-dd'),
      amount: 45000,
      category: 'Rent',
      type: 'expense',
      description: 'Monthly Rent',
      merchantName: 'Modern Living LLC'
    });

    // Utilities
    transactions.push({
      id: `utils-${i}`,
      date: format(new Date(monthDate.getFullYear(), monthDate.getMonth(), 5), 'yyyy-MM-dd'),
      amount: 12000 + Math.random() * 5000,
      category: 'Utilities',
      type: 'expense',
      description: 'Electricity & Water',
      merchantName: 'Electric Co.'
    });
  }

  // Generate random transactions
  const otherCategories: Category[] = ['Food', 'Travel', 'Shopping', 'Entertainment', 'Freelance'];
  
  for (let i = 0; i < 40; i++) {
    const category = otherCategories[Math.floor(Math.random() * otherCategories.length)];
    const type = category === 'Freelance' ? 'income' : 'expense';
    const amount = type === 'income' 
      ? 15000 + Math.random() * 50000 
      : 500 + Math.random() * 20000;
    
    const randomDaysAgo = Math.floor(Math.random() * 180); // 6 months
    const date = format(subDays(now, randomDaysAgo), 'yyyy-MM-dd');
    
    const merchantOptions = merchants[category];
    const merchantName = merchantOptions[Math.floor(Math.random() * merchantOptions.length)];

    transactions.push({
      id: `random-${i}`,
      date,
      amount: parseFloat(amount.toFixed(2)),
      category,
      type,
      description: `${category} purchase`,
      merchantName
    });
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const mockTransactions = generateMockTransactions();
