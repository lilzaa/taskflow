import { useState } from 'react';
import './Header.css';

const Header = ({ totalTasks, searchQuery, setSearchQuery, filterPriority, setFilterPriority, onReset }) => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">TaskFlow</span>
          <span className="logo-badge">Pro</span>
        </div>
        <div className="header-meta">
          <span className="task-count">{totalTasks} tasks</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-bar">
          <svg className="search-icon" viewBox="0 0 20 20" fill="none">
            <circle cx="8.5" cy="8.5" r="5.75" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M13 13L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>×</button>
          )}
        </div>
      </div>

      <div className="header-right">
        <div className="filter-wrapper">
          <button
            className={`btn-filter ${showFilters ? 'active' : ''} ${filterPriority !== 'all' ? 'has-filter' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
              <path d="M3 5h14M6 10h8M9 15h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Filter
            {filterPriority !== 'all' && <span className="filter-dot" />}
          </button>
          {showFilters && (
            <div className="filter-dropdown">
              <p className="filter-label">Priority</p>
              {['all', 'high', 'medium', 'low'].map((p) => (
                <button
                  key={p}
                  className={`filter-option ${filterPriority === p ? 'selected' : ''}`}
                  onClick={() => { setFilterPriority(p); setShowFilters(false); }}
                >
                  {p === 'all' ? '🔘 All priorities' : p === 'high' ? '🔴 High' : p === 'medium' ? '🟡 Medium' : '🟢 Low'}
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="btn-reset" onClick={onReset} title="Reset to demo data">
          <svg viewBox="0 0 20 20" fill="none" width="15" height="15">
            <path d="M4 4v4h4M16 16v-4h-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4.93 10A6 6 0 1 0 6 6.93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Reset
        </button>

        <div className="avatar-group">
          {['S', 'M', 'A'].map((l, i) => (
            <div key={l} className="avatar" style={{ '--delay': i }}>
              {l}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
