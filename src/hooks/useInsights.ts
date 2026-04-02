import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { subMonths, startOfMonth, endOfMonth, isWithinInterval, format } from 'date-fns';

export const useInsights = () => {
  const { transactions } = useAppContext();

  const insights = useMemo(() => {
    const now = new Date();
    const currentMonthStart = startOfMonth(now);
    const currentMonthEnd = endOfMonth(now);

    // 1. Highest spending category this month
    const monthExpenses = transactions.filter(tx => 
      tx.type === 'expense' && 
      isWithinInterval(new Date(tx.date), { start: currentMonthStart, end: currentMonthEnd })
    );

    const categorySpending: Record<string, number> = {};
    monthExpenses.forEach(tx => {
      categorySpending[tx.category] = (categorySpending[tx.category] || 0) + tx.amount;
    });

    const highestCategory = Object.entries(categorySpending).reduce((prev, curr) => 
      (curr[1] > (prev?.[1] || 0) ? curr : prev), null as [string, number] | null
    );

    // 2. Month-over-month comparison (last 3 months)
    const last3Months = Array.from({ length: 3 }).map((_, i) => {
      const date = subMonths(now, i);
      const start = startOfMonth(date);
      const end = endOfMonth(date);
      const monthLabel = format(date, 'MMM');
      
      const monthTxs = transactions.filter(tx => 
        isWithinInterval(new Date(tx.date), { start, end })
      );

      const income = monthTxs.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
      const expense = monthTxs.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);

      return { name: monthLabel, income, expense };
    }).reverse();

    // 3. Top 3 merchants by spend (all time or last 6 months)
    const merchantSpending: Record<string, number> = {};
    const totalExpense = transactions
      .filter(tx => tx.type === 'expense')
      .reduce((sum, tx) => {
        merchantSpending[tx.merchantName] = (merchantSpending[tx.merchantName] || 0) + tx.amount;
        return sum + tx.amount;
      }, 0);

    const topMerchants = Object.entries(merchantSpending)
      .map(([name, amount]) => ({ name, amount, percentage: (amount / totalExpense) * 100 }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 3);

    // 4. Savings trend (income - expenses) over 6 months
    const last6MonthsTrend = Array.from({ length: 6 }).map((_, i) => {
      const date = subMonths(now, i);
      const start = startOfMonth(date);
      const end = endOfMonth(date);
      const monthLabel = format(date, 'MMM');
      
      const monthTxs = transactions.filter(tx => 
        isWithinInterval(new Date(tx.date), { start, end })
      );

      const income = monthTxs.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
      const expense = monthTxs.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);

      return { name: monthLabel, savings: income - expense, income, expense };
    }).reverse();

    // 5. Budget health indicator (this month)
    const currentIncome = transactions
      .filter(tx => tx.type === 'income' && isWithinInterval(new Date(tx.date), { start: currentMonthStart, end: currentMonthEnd }))
      .reduce((sum, tx) => sum + tx.amount, 0);
    
    const currentExpense = transactions
      .filter(tx => tx.type === 'expense' && isWithinInterval(new Date(tx.date), { start: currentMonthStart, end: currentMonthEnd }))
      .reduce((sum, tx) => sum + tx.amount, 0);

    const healthRatio = currentIncome > 0 ? (currentExpense / currentIncome) * 100 : 0;

    // 6. Smart tip
    let smartTip = "You're doing great! Keep tracking your expenses to stay on budget.";
    if (highestCategory) {
      if (highestCategory[0] === 'Food') {
        smartTip = "Your food spending is high this month. Consider meal prepping to save up to 40% on dining costs.";
      } else if (highestCategory[0] === 'Shopping') {
        smartTip = "Shopping is your top category. Try the '24-hour rule' before making non-essential purchases.";
      } else if (highestCategory[0] === 'Entertainment') {
        smartTip = "Entertainment costs are up. Check for unused subscriptions you can cancel.";
      }
    }

    return {
      highestCategory,
      last3Months,
      topMerchants,
      last6MonthsTrend,
      healthRatio,
      smartTip,
      currentIncome,
      currentExpense
    };
  }, [transactions]);

  return insights;
};
