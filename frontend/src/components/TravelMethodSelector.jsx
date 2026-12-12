import React from 'react';
import { Bus, Train, Plane, Car, Key, Check } from 'lucide-react';

const TravelMethodSelector = ({ selectedMethod, onSelectMethod }) => {
  const methods = [
    {
      id: 'bus',
      title: 'Bus',
      icon: <Bus size={24} />,
      desc: 'Intercity sleepers & Volvo coaches',
      color: 'var(--accent-cyan)'
    },
    {
      id: 'train',
      title: 'Train',
      icon: <Train size={24} />,
      desc: 'Express & Vande Bharat classes',
      color: 'var(--primary)'
    },
    {
      id: 'flight',
      title: 'Flight',
      icon: <Plane size={24} style={{ transform: 'rotate(45deg)' }} />,
      desc: 'Fast domestic & connecting airfare',
      color: 'var(--secondary)'
    },
    {
      id: 'cab',
      title: 'Cab / Taxi',
      icon: <Car size={24} />,
      desc: 'Door-to-door outstation rides',
      color: 'var(--accent-amber)'
    },
    {
      id: 'car_rental',
      title: 'Car Rental',
      icon: <Key size={24} />,
      desc: 'Self-drive manual & automatic',
      color: 'var(--accent-rose)'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h2
          style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            fontFamily: 'var(--font-heading)',
            color: 'var(--text-primary)'
          }}
        >
          1. Choose Travel Mode
        </h2>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Switch anytime to compare fares across networks
        </span>
      </div>

      <div className="method-selector-grid">
        {methods.map((method) => {
          const isSelected = selectedMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelectMethod(method.id)}
              className="glass-card"
              style={{
                padding: '1.15rem',
                border: isSelected ? `1.5px solid ${method.color}` : '1px solid var(--border-glass)',
                boxShadow: isSelected ? `0 8px 24px -6px ${method.color}44` : undefined,
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                alignItems: 'flex-start',
                width: '100%',
                background: isSelected
                  ? 'linear-gradient(145deg, rgba(30, 41, 59, 0.92), rgba(15, 23, 42, 0.85))'
                  : 'var(--bg-glass)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <div
                  style={{
                    color: isSelected ? '#ffffff' : method.color,
                    background: isSelected ? method.color : 'rgba(255,255,255,0.04)',
                    padding: '0.6rem',
                    borderRadius: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  {method.icon}
                </div>

                {isSelected && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: method.color,
                      background: 'rgba(255,255,255,0.06)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '999px'
                    }}
                  >
                    <Check size={12} /> Active
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <h3
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: isSelected ? '#ffffff' : 'var(--text-primary)'
                  }}
                >
                  {method.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.4'
                  }}
                >
                  {method.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <style>{`
        .method-selector-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 1rem;
          width: 100%;
        }
        @media (max-width: 1100px) {
          .method-selector-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .method-selector-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  );
};

export default TravelMethodSelector;
