import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Compass, MapPin } from 'lucide-react';

const PopularDestinations = ({ onSelectDestination }) => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get('/api/travel/destinations');
        setDestinations(res.data);
      } catch (err) {
        console.error('Error fetching destinations:', err);
        // Fallback static list
        setDestinations([
          { name: 'Bhubaneswar', code: 'BBI', gradient: 'linear-gradient(135deg, #12c2e9 0%, #c471ed 50%, #f64f59 100%)', description: 'The Temple City of India.' },
          { name: 'Kolkata', code: 'CCU', gradient: 'linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)', description: 'The City of Joy.' },
          { name: 'Delhi', code: 'DEL', gradient: 'linear-gradient(135deg, #8A2387 0%, #E94057 50%, #F27121 100%)', description: 'The Capital City of India.' },
          { name: 'Mumbai', code: 'BOM', gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', description: 'The Dream City of India.' },
          { name: 'Bengaluru', code: 'BLR', gradient: 'linear-gradient(135deg, #3a7bd5 0%, #3a6073 100%)', description: 'The Silicon Valley of India.' },
          { name: 'Hyderabad', code: 'HYD', gradient: 'linear-gradient(135deg, #FC466B 0%, #3F5EFB 100%)', description: 'The Pearl City.' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{
          fontSize: '1.6rem',
          fontWeight: 800,
          fontFamily: 'var(--font-heading)',
          color: 'var(--text-primary)',
          marginBottom: '0.5rem'
        }}>
          Popular Destinations
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Quickly select a destination to search for travel routes.
        </p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
          <div className="spin-slow" style={{
            border: '3px solid rgba(255,255,255,0.05)',
            borderTop: '3px solid var(--primary)',
            width: '40px',
            height: '40px',
            borderRadius: '50%'
          }}></div>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          width: '100%'
        }}>
          {destinations.map((dest, idx) => (
            <button
              key={idx}
              onClick={() => onSelectDestination(dest.name)}
              className="glass-card animate-fade-in-up"
              style={{
                padding: 0,
                textAlign: 'left',
                border: '1px solid var(--border-glass)',
                cursor: 'pointer',
                minHeight: '160px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                position: 'relative',
                animationDelay: `${idx * 100}ms`
              }}
            >
              {/* Background gradient overlay */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: dest.gradient || 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
                opacity: 0.35,
                zIndex: 1,
                transition: 'var(--transition-normal)'
              }} className="dest-gradient-overlay" />

              {/* Glowing hover state overlay */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.3) 100%)',
                zIndex: 2
              }} />

              {/* Card info content */}
              <div style={{
                position: 'relative',
                zIndex: 3,
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                width: '100%'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={16} color="var(--primary)" />
                    <span style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                      {dest.name}
                    </span>
                  </div>
                  {dest.code && (
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      background: 'rgba(255,255,255,0.08)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      color: 'var(--text-secondary)'
                    }}>{dest.code}</span>
                  )}
                </div>
                <p style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.4'
                }}>{dest.description}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      <style>{`
        .glass-card:hover .dest-gradient-overlay {
          opacity: 0.65 !important;
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
};

export default PopularDestinations;
