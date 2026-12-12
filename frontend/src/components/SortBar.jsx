import React from 'react';
import { ArrowDownAZ, Award, Zap, Clock, TrendingUp, TrendingDown } from 'lucide-react';

const SortBar = ({ activeSort, onSortChange, resultCount }) => {
  const options = [
    { id: 'cheapest', label: 'Cheapest', icon: <TrendingDown size={14} /> },
    { id: 'fastest', label: 'Fastest', icon: <Zap size={14} /> },
    { id: 'earliest', label: 'Earliest', icon: <Clock size={14} /> },
    { id: 'highest_rated', label: 'Top Rated', icon: <Award size={14} /> },
    { id: 'expensive', label: 'Highest Price', icon: <TrendingUp size={14} /> }
  ];

  return (
    <div
      className="glass"
      style={{
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border-glass)',
        padding: '0.75rem 1.15rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.85rem',
        flexWrap: 'wrap',
        width: '100%'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)' }}>
        <ArrowDownAZ size={16} color="var(--primary-bright)" />
        <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>Sort by</span>
        {typeof resultCount === 'number' && (
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              borderLeft: '1px solid var(--border-glass)',
              paddingLeft: '0.6rem'
            }}
          >
            {resultCount} {resultCount === 1 ? 'option' : 'options'}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
        {options.map((opt) => {
          const isActive = activeSort === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSortChange(opt.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.38rem',
                padding: '0.4rem 0.78rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                borderRadius: '8px',
                border: isActive ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                background: isActive ? 'rgba(59, 130, 246, 0.18)' : 'rgba(255, 255, 255, 0.02)',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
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
