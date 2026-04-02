import React from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Insights from './components/Insights';
import Settings from './components/Settings';
import './index.css';

const MainContent = () => {
  const { activeTab } = useFinance();

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return <Dashboard view="overview" />;
      case 'Transactions':
        return <Dashboard view="transactions" />;
      case 'Insights':
        return (
          <div style={{ padding: '3rem', marginLeft: '280px' }} className="animate-fade-in">
            <Insights />
          </div>
        );
      case 'Settings':
        return (
          <div style={{ marginLeft: '280px' }} className="animate-fade-in">
            <Settings />
          </div>
        );
      default:
        return <Dashboard view="overview" />;
    }
  };

  return (
    <main className="main-viewport">
      {renderContent()}
    </main>
  );
};

function App() {
  return (
    <FinanceProvider>
      <div className="layout">
        <Sidebar />
        <MainContent />
      </div>
    </FinanceProvider>
  );
}

export default App;
