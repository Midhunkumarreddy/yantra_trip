import React, { useState, useEffect } from 'react';
import { Compass, Sun, Moon, Menu, LogOut } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ currentTheme, onToggleTheme, onLogout, onNavigate, activeTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor window scroll to apply background styling dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    onLogout();
  };

  const handleLinkClick = (tab) => {
    onNavigate(tab);
    setIsOpen(false);
  };

  return (
    <nav className={`navbar glass ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        {/* Logo */}
        <div className="logo-container" onClick={() => handleLinkClick('home')}>
          <Compass size={28} className="logo-icon" style={{ color: 'var(--primary)' }} />
          <span className="logo-text">YatraGo</span>
        </div>

        {/* Navigation Links */}
        <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
          <li>
            <span 
              className={`nav-link ${activeTab === 'home' ? 'active' : ''}`} 
              onClick={() => handleLinkClick('home')}
            >
              Packages
            </span>
          </li>
          <li>
            <span 
              className={`nav-link ${activeTab === 'bookings' ? 'active' : ''}`} 
              onClick={() => handleLinkClick('bookings')}
            >
              My Bookings
            </span>
          </li>
          <li>
            <span 
              className={`nav-link ${activeTab === 'testimonials' ? 'active' : ''}`} 
              onClick={() => handleLinkClick('testimonials')}
            >
              Testimonials
            </span>
          </li>
          <li>
            <span 
              className={`nav-link ${activeTab === 'faq' ? 'active' : ''}`} 
              onClick={() => handleLinkClick('faq')}
            >
              FAQ
            </span>
          </li>
        </ul>

        {/* Actions (Theme Toggle, Logout, Hamburger) */}
        <div className="nav-actions">
          {/* Theme Toggler */}
          <button 
            onClick={onToggleTheme} 
            className="theme-toggle-btn"
            aria-label="Toggle theme"
          >
            {currentTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            id="logout-btn"
            onClick={handleLogout} 
            className="btn btn-secondary" 
            style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}
          >
            <LogOut size={16} />
            <span className="desktop-only">Logout</span>
          </button>

          {/* Hamburger Mobile Menu */}
          <button 
            className={`hamburger ${isOpen ? 'open' : ''}`} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
