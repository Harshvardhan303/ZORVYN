import React from 'react';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  PieChart, 
  Settings, 
  Sun, 
  Moon, 
  ShieldCheck, 
  ShieldQuestion,
  User
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import './Sidebar.css';

const Sidebar = () => {
  const { currentRole, toggleRole, theme, toggleTheme, activeTab, setActiveTab } = useFinance();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: ArrowLeftRight, label: 'Transactions' },
    { icon: PieChart, label: 'Insights' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>FinRate</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, idx) => (
          <button 
            key={idx} 
            className={`nav-item ${activeTab === item.label ? 'active' : ''}`}
            onClick={() => setActiveTab(item.label)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="role-switch glass" onClick={toggleRole}>
          {currentRole === 'Admin' ? <ShieldCheck size={18} /> : <ShieldQuestion size={18} />}
          <span>{currentRole} Role</span>
        </div>
        
        <div className="utility-buttons">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
