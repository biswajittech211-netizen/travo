import React from 'react';
import { ArrowDownAZ, Award, Zap, Clock, TrendingUp, TrendingDown } from 'lucide-react';

const SortBar = ({ activeSort, onSortChange }) => {
  const options = [
    { id: 'cheapest', label: 'Cheapest First', icon: <TrendingDown size={14} /> },
    { id: 'expensive', label: 'Most Expensive', icon: <TrendingUp size={14} /> },
    { id: 'fastest', label: 'Fastest Journey', icon: <Zap size={14} /> },
    { id: 'earliest', label: 'Earliest Departure', icon: <Clock size={14} /> },
    { id: 'highest_rated', label: 'Highest Rated', icon: <Award size={14} /> }
  ];

  return (
    <div className="glass" style={{
      borderRadius: 'var(--radius-sm)',
      border: '1px solid var(--border-glass)',
      padding: '0.75rem 1.25rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
      flexWrap: 'wrap',
      width: '100%'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
        <ArrowDownAZ size={16} />
        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Sort by:</span>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }} className="sort-buttons-container">
        {options.map((opt) => {
          const isActive = activeSort === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onSortChange(opt.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.8rem',
                fontSize: '0.8rem',
                fontWeight: 600,
                borderRadius: '4px',
                border: isActive ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                background: isActive ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = 'var(--border-glass)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SortBar;
