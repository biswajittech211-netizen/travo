import React from 'react';
import { Bus, Train, Plane, Car, Key } from 'lucide-react';

const TravelMethodSelector = ({ selectedMethod, onSelectMethod }) => {
  const methods = [
    {
      id: 'bus',
      title: 'Bus',
      icon: <Bus size={32} />,
      desc: 'Affordable, intercity coach rides connecting routes locally.',
      color: 'var(--accent-cyan)'
    },
    {
      id: 'train',
      title: 'Train',
      icon: <Train size={32} />,
      desc: 'Scenic and comfortable journeys across the national network.',
      color: 'var(--primary)'
    },
    {
      id: 'flight',
      title: 'Flight',
      icon: <Plane size={32} style={{ transform: 'rotate(45deg)' }} />,
      desc: 'Fast, long-distance domestic air routes between major hubs.',
      color: 'var(--secondary)'
    },
    {
      id: 'cab',
      title: 'Cab / Taxi',
      icon: <Car size={32} />,
      desc: 'Door-to-door convenience with dedicated driver hires.',
      color: 'var(--accent-amber)'
    },
    {
      id: 'car_rental',
      title: 'Car Rental',
      icon: <Key size={32} />,
      desc: 'Self-drive freedom with choice of manual or auto shifts.',
      color: 'var(--accent-rose)'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
      <h3 style={{
        fontSize: '1.4rem',
        fontWeight: 700,
        fontFamily: 'var(--font-heading)',
        textAlign: 'center',
        color: 'var(--text-primary)'
      }}>
        How do you want to travel?
      </h3>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.25rem',
        width: '100%'
      }}>
        {methods.map((method) => {
          const isSelected = selectedMethod === method.id;
          return (
            <button
              key={method.id}
              onClick={() => onSelectMethod(method.id)}
              className="glass-card"
              style={{
                border: isSelected ? `2px solid ${method.color}` : '1px solid var(--border-glass)',
                boxShadow: isSelected ? `0 0 20px 0 ${method.color}33` : 'none',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                textTransform: 'none',
                alignItems: 'flex-start',
                width: '100%',
                background: isSelected ? 'rgba(255,255,255,0.02)' : 'var(--bg-glass)'
              }}
            >
              {/* Icon Container */}
              <div style={{
                color: isSelected ? '#ffffff' : method.color,
                background: isSelected ? method.color : 'rgba(255,255,255,0.03)',
                padding: '0.75rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition-fast)'
              }}>
                {method.icon}
              </div>
              
              {/* Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <h4 style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: isSelected ? '#ffffff' : 'var(--text-primary)'
                }}>{method.title}</h4>
                <p style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.4'
                }}>{method.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TravelMethodSelector;
