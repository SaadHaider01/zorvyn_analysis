import React, { useMemo, useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { StatCard } from '../components/StatCard';
import { AreaChartComponent, DonutChartComponent } from '../components/Charts';
import { RecentTransactions } from '../components/RecentTransactions';
import { CardSkeleton, ChartSkeleton } from '../components/Skeleton';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  PieChart as PieIcon 
} from 'lucide-react';
import { startOfMonth, endOfMonth, isWithinInterval, subMonths, format } from 'date-fns';

const Dashboard: React.FC = () => {
  const { transactions } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const stats = useMemo(() => {
    const now = new Date();
    const currentMonthStart = startOfMonth(now);
    const currentMonthEnd = endOfMonth(now);
    
    const lastMonthStart = startOfMonth(subMonths(now, 1));
    const lastMonthEnd = endOfMonth(subMonths(now, 1));

    const totalIncome = transactions
      .filter(tx => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0);
    
    const totalExpense = transactions
      .filter(tx => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const currentMonthIncome = transactions
      .filter(tx => tx.type === 'income' && isWithinInterval(new Date(tx.date), { start: currentMonthStart, end: currentMonthEnd }))
      .reduce((sum, tx) => sum + tx.amount, 0);

    const currentMonthExpense = transactions
      .filter(tx => tx.type === 'expense' && isWithinInterval(new Date(tx.date), { start: currentMonthStart, end: currentMonthEnd }))
      .reduce((sum, tx) => sum + tx.amount, 0);

    const lastMonthIncome = transactions
      .filter(tx => tx.type === 'income' && isWithinInterval(new Date(tx.date), { start: lastMonthStart, end: lastMonthEnd }))
      .reduce((sum, tx) => sum + tx.amount, 0);

    const lastMonthExpense = transactions
      .filter(tx => tx.type === 'expense' && isWithinInterval(new Date(tx.date), { start: lastMonthStart, end: lastMonthEnd }))
      .reduce((sum, tx) => sum + tx.amount, 0);

    const incomeTrend = lastMonthIncome > 0 ? ((currentMonthIncome - lastMonthIncome) / lastMonthIncome) * 100 : 0;
    const expenseTrend = lastMonthExpense > 0 ? ((currentMonthExpense - lastMonthExpense) / lastMonthExpense) * 100 : 0;

    const savingsRate = currentMonthIncome > 0 ? ((currentMonthIncome - currentMonthExpense) / currentMonthIncome) * 100 : 0;

    return {
      totalBalance: totalIncome - totalExpense,
      currentMonthIncome,
      currentMonthExpense,
      savingsRate,
      incomeTrend,
      expenseTrend
    };
  }, [transactions]);

  const chartData = useMemo(() => {
    const now = new Date();
    const trendData = Array.from({ length: 6 }).map((_, i) => {
      const date = subMonths(now, i);
      const monthLabel = format(date, 'MMM');
      const start = startOfMonth(date);
      const end = endOfMonth(date);

      // Cumulative balance up to the end of this month
      const balanceUpToMonth = transactions
        .filter(tx => new Date(tx.date) <= end)
        .reduce((sum, tx) => sum + (tx.type === 'income' ? tx.amount : -tx.amount), 0);

      return { name: monthLabel, balance: parseFloat(balanceUpToMonth.toFixed(0)) };
    }).reverse();

    const currentMonthTxs = transactions.filter(tx => 
      tx.type === 'expense' && 
      isWithinInterval(new Date(tx.date), { 
        start: startOfMonth(now), 
        end: endOfMonth(now) 
      })
    );

    const categorySpending: Record<string, number> = {};
    currentMonthTxs.forEach(tx => {
      categorySpending[tx.category] = (categorySpending[tx.category] || 0) + tx.amount;
    });

    const categoryColors: Record<string, string> = {
      Food: '#FB923C',
      Rent: '#3B82F6',
      Travel: '#A855F7',
      Shopping: '#F472B6',
      Utilities: '#22D3EE',
      Entertainment: '#6366F1',
    };

    const donutData = Object.entries(categorySpending).map(([name, value]) => ({
      name,
      value: parseFloat(value.toFixed(0)),
      color: categoryColors[name] || '#94A3B8'
    }));

    return { trendData, donutData, totalMonthExpense: stats.currentMonthExpense };
  }, [transactions, stats.currentMonthExpense]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2"><ChartSkeleton /></div>
          <div><ChartSkeleton /></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Balance" 
          value={stats.totalBalance} 
          icon={Wallet} 
          color="accent"
        />
        <StatCard 
          title="Monthly Income" 
          value={stats.currentMonthIncome} 
          icon={TrendingUp} 
          trend={parseFloat(stats.incomeTrend.toFixed(1))}
          color="income"
        />
        <StatCard 
          title="Monthly Expenses" 
          value={stats.currentMonthExpense} 
          icon={TrendingDown} 
          trend={parseFloat(stats.expenseTrend.toFixed(1))}
          color="expense"
        />
        <StatCard 
          title="Savings Rate" 
          value={stats.savingsRate} 
          icon={PieIcon} 
          isCurrency={false} 
          isPercentage={true}
          color="insight"
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AreaChartComponent data={chartData.trendData} />
        </div>
        <div>
          <DonutChartComponent 
            data={chartData.donutData} 
            total={chartData.totalMonthExpense} 
          />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentTransactions transactions={transactions} />
        </div>
        <div className="glass-card p-6 flex flex-col justify-center items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-insight/10 border border-insight/20 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-insight" />
          </div>
          <h3 className="text-xl font-bold text-white">Investment Insight</h3>
          <p className="text-slate-400 text-sm max-w-xs">
            Based on your savings rate of {stats.savingsRate.toFixed(1)}%, 
            you could reach your target of ₹50 Lakhs in approximately 18 months.
          </p>
          <button className="px-6 py-2.5 bg-insight hover:bg-insight/90 text-white rounded-xl text-sm font-medium transition-all duration-300">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
