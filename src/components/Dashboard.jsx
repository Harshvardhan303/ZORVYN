import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Plus, 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight,
  Download,
  SortAsc,
  SortDesc
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell
} from 'recharts';
import { format } from 'date-fns';
import { useFinance } from '../context/FinanceContext';
import { calculateTrends, calculateSpendingByCategory } from '../data/mockData';
import AddTransactionModal from './AddTransactionModal';
import './Dashboard.css';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

const Dashboard = ({ view = 'overview' }) => {
  const { 
    transactions, 
    allTransactions,
    stats, 
    currentRole, 
    searchQuery, 
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    setActiveTab,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    downloadCSV
  } = useFinance();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const trendData = calculateTrends(allTransactions);
  const spendingData = calculateSpendingByCategory(allTransactions);

  // Filter transactions for small preview in overview
  const displayedTransactions = view === 'overview' 
    ? transactions.slice(0, 5) 
    : transactions;

  return (
    <main className="dashboard-content animate-fade-in">
      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      <header className="dashboard-header">
        <div className="header-left">
          <h1>{view === 'overview' ? 'Financial Overview' : 'All Transactions'}</h1>
          <p className="text-muted">
            {view === 'overview' 
              ? "Welcome back, here's what's happening with your money."
              : "Review and manage your complete transaction history."}
          </p>
        </div>
        <div className="header-right">
          <div className="search-bar glass">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="export-btn glass" onClick={downloadCSV}>
            <Download size={18} />
            <span>Export</span>
          </button>
          {currentRole === 'Admin' && (
            <button className="add-btn" onClick={() => setIsModalOpen(true)}>
              <Plus size={20} />
              <span>Add Transaction</span>
            </button>
          )}
        </div>
      </header>

      {view === 'overview' && (
        <>
          {/* Summary Cards */}
          <section className="summary-grid">
            <div className="stat-card glass animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="stat-icon balance"><Wallet size={24} /></div>
              <div className="stat-info">
                <span className="label">Total Balance</span>
                <div className="value">₹{stats.totalBalance.toLocaleString('en-IN')}</div>
                <span className="trend positive"><TrendingUp size={14} /> +2.5% this month</span>
              </div>
            </div>
            <div className="stat-card glass animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="stat-icon income"><ArrowUpRight size={24} /></div>
              <div className="stat-info">
                <span className="label">Total Income</span>
                <div className="value">₹{stats.totalIncome.toLocaleString('en-IN')}</div>
                <span className="trend positive"><TrendingUp size={14} /> +12% from last month</span>
              </div>
            </div>
            <div className="stat-card glass animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="stat-icon expense"><ArrowDownRight size={24} /></div>
              <div className="stat-info">
                <span className="label">Total Expenses</span>
                <div className="value">₹{stats.totalExpenses.toLocaleString('en-IN')}</div>
                <span className="trend negative"><TrendingDown size={14} /> +5% from last month</span>
              </div>
            </div>
          </section>

          {/* Visualizations */}
          <section className="charts-grid">
            <div className="chart-container glass animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <h3>Balance Trend (Last 30 Days)</h3>
              <div className="h-300">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                    <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                    <YAxis tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-lg)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="balance" 
                      stroke="var(--primary)" 
                      fillOpacity={1} 
                      fill="url(#colorInc)" 
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-container glass animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <h3>Spending by Category</h3>
              <div className="h-300">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={spendingData}
                      cx="51%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {spendingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-lg)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Transactions Table */}
      <section className="transactions-section glass animate-fade-in" style={{ animationDelay: '0.6s' }}>
        <header className="section-header">
          <h3>{view === 'overview' ? 'Recent Transactions' : 'Transaction History'}</h3>
          <div className="filters">
            {view === 'transactions' && (
              <div className="filter-controls">
                <div className="filter-group">
                  <Filter size={16} />
                  <select 
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="All">All Categories</option>
                    <option value="Housing">Housing</option>
                    <option value="Food & Dining">Food & Dining</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Income">Income</option>
                  </select>
                </div>
                
                <div className="filter-group">
                  <span className="sort-label">Sort by:</span>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="date">Date</option>
                    <option value="amount">Amount</option>
                  </select>
                  <button 
                    className="sort-order-btn"
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                    title={`Current order: ${sortOrder}`}
                  >
                    {sortOrder === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />}
                  </button>
                </div>
              </div>
            )}
            {view === 'overview' && (
              <button 
                className="view-all-btn"
                onClick={() => setActiveTab('Transactions')}
              >
                View All
              </button>
            )}
          </div>
        </header>

        <div className="table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {displayedTransactions.length > 0 ? (
                displayedTransactions.map((t) => (
                  <tr key={t.id}>
                    <td>
                      <div className="transaction-desc">
                        <span className="desc">{t.description}</span>
                        <span className="id">#{t.id}</span>
                      </div>
                    </td>
                    <td><span className="category-tag">{t.category}</span></td>
                    <td>{format(new Date(t.date), 'MMM dd, yyyy')}</td>
                    <td className={`amount ${t.type}`}>
                      {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                    </td>
                    <td>
                      <span className={`type-badge ${t.type}`}>{t.type}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-state">No transactions found matching your criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
