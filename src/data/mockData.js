import { subDays, format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';

const CATEGORIES = [
  { id: '1', name: 'Housing', color: '#6366f1' },
  { id: '2', name: 'Food & Dining', color: '#ec4899' },
  { id: '3', name: 'Transportation', color: '#10b981' },
  { id: '4', name: 'Entertainment', color: '#f59e0b' },
  { id: '5', name: 'Shopping', color: '#8b5cf6' },
  { id: '6', name: 'Healthcare', color: '#ef4444' },
  { id: '7', name: 'Income', color: '#22c55e' },
];

const generateTransactions = (count = 50) => {
  const transactions = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const isIncome = Math.random() > 0.8;
    const category = isIncome 
      ? CATEGORIES.find(c => c.name === 'Income')
      : CATEGORIES[Math.floor(Math.random() * (CATEGORIES.length - 1))];
    
    const amount = isIncome 
      ? Math.floor(Math.random() * 3000) + 2000
      : Math.floor(Math.random() * 200) + 10;

    transactions.push({
      id: Math.random().toString(36).substr(2, 9),
      date: subDays(now, Math.floor(Math.random() * 90)).toISOString(),
      amount,
      category: category.name,
      type: isIncome ? 'income' : 'expense',
      description: isIncome ? 'Salary Deposit' : `Payment to ${category.name} Store`,
    });
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const INITIAL_TRANSACTIONS = generateTransactions();

export const calculateTrends = (transactions) => {
  const last30Days = eachDayOfInterval({
    start: subDays(new Date(), 29),
    end: new Date(),
  });

  return last30Days.map(date => {
    const dayStr = format(date, 'MMM dd');
    const dayTransactions = transactions.filter(t => 
      format(new Date(t.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );

    const income = dayTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = dayTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return { name: dayStr, income, expenses, balance: income - expenses };
  });
};

export const calculateSpendingByCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const totals = {};

  expenses.forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });

  return Object.entries(totals).map(([name, value]) => ({ name, value }));
};
