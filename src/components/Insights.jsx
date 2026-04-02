import React from 'react';
import { 
  Lightbulb, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle2, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { startOfMonth, subMonths, isSameMonth, parseISO } from 'date-fns';
import { useFinance } from '../context/FinanceContext';
import './Insights.css';

const Insights = () => {
  const { allTransactions, stats } = useFinance();

  // 1. Highest Spending Category (Global - All Transactions)
  const expenseTransactions = allTransactions.filter(t => t.type === 'expense');
  const categoryTotals = expenseTransactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  const highestCategory = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)[0];

  // 2. Monthly Comparison (Current month vs Previous month)
  const now = new Date();
  const currentMonthStart = startOfMonth(now);
  const previousMonthStart = startOfMonth(subMonths(now, 1));

  const currentMonthExpenses = expenseTransactions
    .filter(t => isSameMonth(parseISO(t.date), currentMonthStart))
    .reduce((sum, t) => sum + t.amount, 0);

  const previousMonthExpenses = expenseTransactions
    .filter(t => isSameMonth(parseISO(t.date), previousMonthStart))
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyChange = previousMonthExpenses === 0 
    ? 0 
    : Math.round(((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses) * 100);

  // 3. Savings Rate
  const savingsRate = stats.totalIncome === 0 
    ? 0 
    : Math.round(((stats.totalIncome - stats.totalExpenses) / stats.totalIncome) * 100);

  return (
    <section className="insights-container">
      <div className="section-header">
        <Lightbulb className="icon" size={24} />
        <h2>Global Financial Insights</h2>
        <span className="subtitle">Real-time analysis based on your entire history.</span>
      </div>

      <div className="insights-grid">
        {/* Highest Spending */}
        <div className="insight-card glass animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="status-icon info"><TrendingUp size={20} /></div>
          <div className="insight-body">
            <h4>Highest Spending</h4>
            <p>You've spent the most on <strong>{highestCategory ? highestCategory[0] : 'N/A'}</strong> overall, totaling <strong>₹{highestCategory ? highestCategory[1].toLocaleString('en-IN') : '0'}</strong>.</p>
          </div>
        </div>

        {/* Monthly Comparison */}
        <div className="insight-card glass animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className={`status-icon ${monthlyChange > 0 ? 'warning' : 'success'}`}>
            {monthlyChange > 0 ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
          </div>
          <div className="insight-body">
            <h4>Monthly Trend</h4>
            <p>
              Spending is <strong>{Math.abs(monthlyChange)}% {monthlyChange > 0 ? 'higher' : 'lower'}</strong> 
              than last month. (₹{currentMonthExpenses.toLocaleString('en-IN')} vs ₹{previousMonthExpenses.toLocaleString('en-IN')})
            </p>
          </div>
        </div>

        {/* Savings Rate / Health */}
        <div className="insight-card glass animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="status-icon success"><CheckCircle2 size={20} /></div>
          <div className="insight-body">
            <h4>Savings Health</h4>
            <p>Your current savings rate is <strong>{savingsRate}%</strong>. {savingsRate > 20 ? "Great job! You're on track." : "Try to aim for at least 20% savings."}</p>
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      {stats.totalExpenses > stats.totalIncome && (
        <div className="insight-alert glass animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <AlertCircle className="alert-icon" size={20} />
          <span>Warning: Your total expenses have exceeded your total income. Review your budget immediately.</span>
        </div>
      )}
    </section>
  );
};

export default Insights;
