import React, { useState } from 'react';
import type { Transaction, Category } from '../types';
import { 
  Pencil, 
  Trash2, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ChevronLeft, 
  ChevronRight,
  Download,
  Plus
} from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { useRole } from '../hooks/useRole';
import { formatCurrency } from '../utils/currency';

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

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  onExport: (format: 'csv' | 'json') => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ 
  transactions, 
  onEdit, 
  onDelete, 
  onAdd,
  onExport 
}) => {
  const { isAdmin } = useRole();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = transactions.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="glass-card overflow-hidden">
      {/* Header Actions */}
      <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10">
        <h3 className="text-lg font-semibold text-white">Transactions</h3>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-white/5 rounded-lg p-1">
            <button 
              onClick={() => onExport('csv')}
              className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white flex items-center gap-2 rounded-md transition-colors"
            >
              <Download size={14} /> CSV
            </button>
            <button 
              onClick={() => onExport('json')}
              className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white flex items-center gap-2 rounded-md transition-colors"
            >
              <Download size={14} /> JSON
            </button>
          </div>

          {isAdmin && (
            <button 
              onClick={onAdd}
              className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-accent/20"
            >
              <Plus size={16} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Merchant / Description</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
              {isAdmin && <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {paginatedTransactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 text-sm text-slate-400">
                  {format(new Date(tx.date), 'MMM dd, yyyy')}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">{tx.merchantName}</span>
                    <span className="text-xs text-slate-500">{tx.description}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={clsx(
                    "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                    categoryColors[tx.category] || "text-slate-400 bg-slate-400/10 border-slate-400/20"
                  )}>
                    {tx.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className={clsx(
                    "flex items-center gap-2 text-xs font-medium",
                    tx.type === 'income' ? "text-income" : "text-expense"
                  )}>
                    {tx.type === 'income' ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
                    {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={clsx(
                    "text-sm font-bold",
                    tx.type === 'income' ? "text-income" : "text-expense"
                  )}>
                    {tx.type === 'income' ? '+' : '-'} {formatCurrency(tx.amount)}
                  </span>
                </td>
                {isAdmin && (
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onEdit(tx)}
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <Pencil size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete(tx.id)}
                        className="p-1.5 text-slate-400 hover:text-expense hover:bg-expense/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {transactions.length === 0 && (
        <div className="p-12 text-center">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-8 h-8 text-slate-600" />
          </div>
          <h4 className="text-lg font-semibold text-white mb-1">No transactions found</h4>
          <p className="text-slate-500 text-sm mb-6">Try adjusting your filters to find what you're looking for.</p>
          <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors">
            Clear Filters
          </button>
        </div>
      )}

      {/* Pagination */}
      {transactions.length > 0 && (
        <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Showing <span className="text-white font-medium">{startIndex + 1}</span> to <span className="text-white font-medium">{Math.min(startIndex + itemsPerPage, transactions.length)}</span> of <span className="text-white font-medium">{transactions.length}</span> transactions
          </p>
          
          <div className="flex items-center gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-1.5 rounded-lg border border-white/10 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={clsx(
                    "w-8 h-8 rounded-lg text-xs font-bold transition-colors",
                    currentPage === i + 1 ? "bg-accent text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-1.5 rounded-lg border border-white/10 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
