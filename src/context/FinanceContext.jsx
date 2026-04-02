import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/mockData';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });
  const [currentRole, setCurrentRole] = useState('Admin'); 
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [theme, setTheme] = useState('light');

  // Persistence (Optional Enhancement)
  useEffect(() => {
    const savedRole = localStorage.getItem('finance_role');
    if (savedRole) setCurrentRole(savedRole);
    
    const savedTheme = localStorage.getItem('finance_theme');
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('finance_role', currentRole);
    localStorage.setItem('finance_theme', theme);
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
    document.documentElement.setAttribute('data-theme', theme);
  }, [currentRole, theme, transactions]);

  const filteredTransactions = useMemo(() => {
    let result = transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || t.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

    // Apply Sorting
    result.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];

      if (sortBy === 'date') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      }

      if (sortOrder === 'asc') return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });

    return result;
  }, [transactions, searchQuery, categoryFilter, sortBy, sortOrder]);

  const stats = useMemo(() => {
    const totalBalance = transactions.reduce((sum, t) => 
      t.type === 'income' ? sum + t.amount : sum - t.amount, 0);
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return { totalBalance, totalIncome, totalExpenses };
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    if (currentRole !== 'Admin') return;
    setTransactions(prev => [
      { 
        ...newTransaction, 
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString()
      },
      ...prev
    ]);
  };

  const toggleRole = () => setCurrentRole(prev => prev === 'Admin' ? 'Viewer' : 'Admin');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const downloadCSV = () => {
    const headers = ['ID', 'Date', 'Description', 'Amount (INR)', 'Category', 'Type'];
    const rows = filteredTransactions.map(t => [
      t.id, 
      new Date(t.date).toLocaleDateString(), 
      t.description, 
      t.amount, 
      t.category, 
      t.type
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `finpulse_transactions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <FinanceContext.Provider value={{
      transactions: filteredTransactions,
      allTransactions: transactions,
      stats,
      currentRole,
      activeTab,
      setActiveTab,
      searchQuery,
      setSearchQuery,
      categoryFilter,
      setCategoryFilter,
      sortBy,
      setSortBy,
      sortOrder,
      setSortOrder,
      addTransaction,
      toggleRole,
      theme,
      toggleTheme,
      downloadCSV
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};
