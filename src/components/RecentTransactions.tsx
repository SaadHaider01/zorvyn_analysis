import React from 'react';
import type { Transaction, Category } from '../types';
import { 
  ShoppingBag, 
  Home, 
  Briefcase, 
  Plane, 
  ShoppingCart, 
  Wrench, 
  Film, 
  Users,
  CreditCard
} from 'lucide-react';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import { NavLink } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';

const categoryIcons: Record<Category, React.ReactNode> = {
  Food: <ShoppingBag size={18} />,
  Rent: <Home size={18} />,
  Salary: <Briefcase size={18} />,
  Travel: <Plane size={18} />,
  Shopping: <ShoppingCart size={18} />,
  Utilities: <Wrench size={18} />,
  Entertainment: <Film size={18} />,
  Freelance: <Users size={18} />,
};

const categoryColors: Record<Category, string> = {
  Food: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  Rent: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  Salary: 'text-green-400 bg-green-400/10 border-green-400/20',
  Travel: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  Shopping: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
  Utilities: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  Entertainment: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20',
  Freelance: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
};

export const RecentTransactions: React.FC<{ transactions: Transaction[] }> = ({ transactions }) => {
  return (
    <div className="glass-card p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
        <NavLink to="/transactions" className="text-sm text-accent font-medium hover:underline">View All</NavLink>
      </div>

      <div className="space-y-4">
        {transactions.slice(0, 5).map((tx) => (
          <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-4">
              <div className={clsx(
                "p-2.5 rounded-xl border",
                categoryColors[tx.category] || "text-slate-400 bg-slate-400/10 border-slate-400/20"
              )}>
                {categoryIcons[tx.category] || <CreditCard size={18} />}
              </div>
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-accent transition-colors">{tx.merchantName}</p>
                <p className="text-xs text-slate-500">{format(new Date(tx.date), 'MMM dd, yyyy')}</p>
              </div>
            </div>
            
            <div className={clsx(
              "text-sm font-bold",
              tx.type === 'income' ? "text-income" : "text-expense"
            )}>
              {tx.type === 'income' ? '+' : '-'} {formatCurrency(tx.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
