import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import type { LucideIcon } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  trend?: number;
  isCurrency?: boolean;
  isPercentage?: boolean;
  color?: 'accent' | 'income' | 'expense' | 'insight';
}

export const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  isCurrency = true, 
  isPercentage = false,
  color = 'accent' 
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1000;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  const formattedValue = isPercentage 
    ? `${displayValue.toFixed(1)}%`
    : isCurrency 
      ? formatCurrency(displayValue)
      : displayValue.toFixed(0);

  const colorMap = {
    accent: 'text-accent bg-accent/10 border-accent/20',
    income: 'text-income bg-income/10 border-income/20',
    expense: 'text-expense bg-expense/10 border-expense/20',
    insight: 'text-insight bg-insight/10 border-insight/20',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-white tracking-tight">{formattedValue}</h3>
          
          {trend !== undefined && (
            <div className={clsx(
              "flex items-center gap-1 mt-2 text-xs font-medium",
              trend >= 0 ? "text-income" : "text-expense"
            )}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
              <span className="text-slate-500 font-normal ml-1">vs last month</span>
            </div>
          )}
        </div>
        
        <div className={clsx("p-3 rounded-xl border", colorMap[color])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
};
