import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { TransactionTable } from '../components/TransactionTable';
import { TransactionFilters } from '../components/TransactionFilters';
import { TransactionModal } from '../components/TransactionModal';
import type { Transaction } from '../types';
import toast from 'react-hot-toast';

const Transactions: React.FC = () => {
  const { filteredTransactions, addTransaction, updateTransaction, deleteTransaction } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (tx: Transaction) => {
    setEditingTransaction(tx);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  const handleSave = (data: any) => {
    if (editingTransaction) {
      updateTransaction({ ...editingTransaction, ...data });
    } else {
      addTransaction(data);
    }
  };

  const handleExport = (format: 'csv' | 'json') => {
    let content = '';
    let fileName = `transactions_${new Date().toISOString().split('T')[0]}`;
    let type = '';

    if (format === 'csv') {
      const headers = ['Date', 'Merchant', 'Category', 'Type', 'Amount', 'Description'];
      const rows = filteredTransactions.map(tx => [
        tx.date,
        `"${tx.merchantName}"`,
        tx.category,
        tx.type,
        tx.amount,
        `"${tx.description}"`
      ]);
      content = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      fileName += '.csv';
      type = 'text/csv;charset=utf-8;';
    } else {
      content = JSON.stringify(filteredTransactions, null, 2);
      fileName += '.json';
      type = 'application/json;charset=utf-8;';
    }

    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Exported ${filteredTransactions.length} transactions to ${format.toUpperCase()}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Transactions</h1>
          <p className="text-slate-500 mt-1">Manage and track all your financial movements</p>
        </div>
      </div>

      <TransactionFilters />

      <TransactionTable 
        transactions={filteredTransactions} 
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
        onExport={handleExport}
      />

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={editingTransaction}
      />
    </div>
  );
};

export default Transactions;
