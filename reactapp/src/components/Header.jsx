import React from 'react';
import './Header.css';

const Header = ({ currentView, onViewChange }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🎯 EventMaster</h1>
        </div>
        <nav className="navigation">
          <button 
            className={`nav-btn ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => onViewChange('home')}
          >
            Home
          </button>
          <button 
            className={`nav-btn ${currentView === 'calendar' ? 'active' : ''}`}
            onClick={() => onViewChange('calendar')}
          >
            Calendar
          </button>
          <button 
            className={`nav-btn ${currentView === 'events' ? 'active' : ''}`}
            onClick={() => onViewChange('events')}
          >
            Events
          </button>
          <button 
            className={`nav-btn ${currentView === 'create' ? 'active' : ''}`}
            onClick={() => onViewChange('create')}
          >
            Create Event
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;