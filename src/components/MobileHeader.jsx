import React from 'react';
import { Menu, X } from 'lucide-react';
import './MobileHeader.css';

const MobileHeader = ({ isMenuOpen, setIsMenuOpen }) => {
  return (
    <header className="mobile-header glass">
      <div className="mobile-brand">
        <h1>FinRate</h1>
      </div>
      <button 
        className="menu-trigger" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle Menu"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
};

export default MobileHeader;
