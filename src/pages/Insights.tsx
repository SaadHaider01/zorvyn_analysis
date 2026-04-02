import React, { useState, useEffect } from 'react';
import { useInsights } from '../hooks/useInsights';
import { CardSkeleton, ChartSkeleton } from '../components/Skeleton';
import { formatCurrency } from '../utils/currency';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line
} from 'recharts';
import { 
  TrendingUp, 
  ShoppingBag, 
  Target, 
  Award, 
  Zap,
  Info
} from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

const Insights: React.FC = () => {
  const { 
    highestCategory, 
    last3Months, 
    topMerchants, 
    last6MonthsTrend, 
    healthRatio, 
    smartTip
  } = useInsights();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
      </div>
    );
  }

  const getHealthColor = (ratio: number) => {
    if (ratio < 70) return 'text-income bg-income/10 border-income/20';
    if (ratio < 90) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    return 'text-expense bg-expense/10 border-expense/20';
  };

  const getHealthProgressColor = (ratio: number) => {
    if (ratio < 70) return 'bg-income';
    if (ratio < 90) return 'bg-yellow-400';
    return 'bg-expense';
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Financial Insights</h1>
        <p className="text-slate-500 mt-1">AI-powered analysis of your spending habits and financial health</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Budget Health Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Budget Health</h3>
              <Target className="text-slate-500 w-5 h-5" />
            </div>
            
            <div className="flex items-end gap-2 mb-2">
              <span className="text-4xl font-bold text-white">{healthRatio.toFixed(0)}%</span>
              <span className="text-sm text-slate-500 mb-2">of income spent</span>
            </div>

            <div className="w-full bg-white/5 rounded-full h-3 mb-6 overflow-hidden border border-white/5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(healthRatio, 100)}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={clsx("h-full rounded-full shadow-lg", getHealthProgressColor(healthRatio))}
              />
            </div>
          </div>

          <div className={clsx("p-4 rounded-xl border flex items-center gap-3", getHealthColor(healthRatio))}>
            <Award className="w-5 h-5 shrink-0" />
            <p className="text-xs font-medium leading-relaxed">
              {healthRatio < 70 
                ? "Excellent! Your spending is well within your means." 
                : healthRatio < 90 
                  ? "Good, but you're approaching your limit. Keep an eye on non-essentials." 
                  : "Critical. Your expenses are exceeding your recommended budget."}
            </p>
          </div>
        </motion.div>

        {/* Highest Category Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Top Spending</h3>
            <ShoppingBag className="text-slate-500 w-5 h-5" />
          </div>

          {highestCategory ? (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-insight/10 border border-insight/20 flex items-center justify-center text-insight">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Highest Category</p>
                  <p className="text-2xl font-bold text-white">{highestCategory[0]}</p>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Spent this month</span>
                  <span className="text-sm font-bold text-white">{formatCurrency(highestCategory[1])}</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5 mt-2">
                  <div className="bg-insight h-full rounded-full w-full" />
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-500 italic">No spending data for this month.</p>
          )}
        </motion.div>

        {/* Smart Tip Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 bg-insight/5 border-insight/20 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Smart Tip</h3>
            <Zap className="text-insight w-5 h-5" />
          </div>

          <p className="text-slate-300 text-lg font-medium leading-relaxed italic">
            "{smartTip}"
          </p>

          <div className="mt-6 flex items-center gap-2 text-xs font-bold text-insight uppercase tracking-widest">
            <Info size={14} /> Personalized for you
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* MoM Comparison */}
        <div className="glass-card p-6 h-[400px]">
          <h3 className="text-lg font-semibold text-white mb-6">Income vs Expenses</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last3Months}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="income" fill="#10B981" radius={[4, 4, 0, 0]} barSize={32} />
                <Bar dataKey="expense" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings Trend */}
        <div className="glass-card p-6 h-[400px]">
          <h3 className="text-lg font-semibold text-white mb-6">Savings Trend (6 Months)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={last6MonthsTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="savings" 
                  stroke="#8B5CF6" 
                  strokeWidth={3} 
                  dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Merchants */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Top Merchants by Spend</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topMerchants.map((merchant, index) => (
            <div key={merchant.name} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 group hover:border-accent/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-lg font-bold text-slate-400 group-hover:text-accent transition-colors">
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-white mb-0.5">{merchant.name}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">{formatCurrency(merchant.amount)}</p>
                  <p className="text-xs font-bold text-accent">{merchant.percentage.toFixed(1)}%</p>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${merchant.percentage}%` }}
                    className="h-full bg-accent"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Insights;
