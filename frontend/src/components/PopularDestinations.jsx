import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, ArrowUpRight } from 'lucide-react';

const FALLBACK_DESTINATIONS = [
  { name: 'Bhubaneswar', code: 'BBI', gradient: 'linear-gradient(135deg, #12c2e9 0%, #c471ed 50%, #f64f59 100%)', description: 'The Temple City of India.' },
  { name: 'Kolkata', code: 'CCU', gradient: 'linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)', description: 'The City of Joy.' },
  { name: 'Delhi', code: 'DEL', gradient: 'linear-gradient(135deg, #8A2387 0%, #E94057 50%, #F27121 100%)', description: 'The Capital City of India.' },
  { name: 'Mumbai', code: 'BOM', gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', description: 'The Dream City of India.' },
  { name: 'Bengaluru', code: 'BLR', gradient: 'linear-gradient(135deg, #3a7bd5 0%, #3a6073 100%)', description: 'The Silicon Valley of India.' },
  { name: 'Hyderabad', code: 'HYD', gradient: 'linear-gradient(135deg, #FC466B 0%, #3F5EFB 100%)', description: 'The Pearl City.' }
];

const PopularDestinations = ({ onSelectDestination }) => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchDestinations = async () => {
      try {
        const res = await axios.get('/api/travel/destinations');
        if (active) {
          setDestinations(Array.isArray(res.data) && res.data.length > 0 ? res.data : FALLBACK_DESTINATIONS);
        }
      } catch (err) {
        console.error('Error fetching destinations:', err);
        if (active) setDestinations(FALLBACK_DESTINATIONS);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchDestinations();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem', marginTop: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)',
              marginBottom: '0.25rem'
            }}
          >
            Popular Destinations
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Click any city to auto-fill your destination and compare routes.
          </p>
        </div>
      </div>

      {loading ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="skeleton-shimmer" style={{ height: '155px', borderRadius: 'var(--radius-md)' }} />
          ))}
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            width: '100%'
          }}
        >
          {destinations.map((dest, idx) => (
            <button
              key={dest._id || dest.name}
              type="button"
              onClick={() => onSelectDestination(dest.name)}
              className="glass-card animate-fade-in-up dest-card-btn"
              style={{
                padding: 0,
                textAlign: 'left',
                border: '1px solid var(--border-glass)',
                cursor: 'pointer',
                minHeight: '155px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                position: 'relative',
                animationDelay: `${idx * 60}ms`
              }}
            >
              {/* Gradient backdrop */}
              <div
                className="dest-gradient-overlay"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: dest.gradient || 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
                  opacity: 0.42,
                  zIndex: 1,
                  transition: 'var(--transition-normal)'
                }}
              />

              {/* Readability scrim */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(7, 11, 20, 0.94) 10%, rgba(7, 11, 20, 0.35) 100%)',
                  zIndex: 2
                }}
              />

              {/* Content */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 3,
                  padding: '1.35rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                  width: '100%'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={16} color="var(--primary-bright)" />
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                      {dest.name}
                    </span>
                  </div>
                  {dest.code && (
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        background: 'rgba(255,255,255,0.1)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px',
                        color: 'var(--text-primary)'
                      }}
                    >
                      {dest.code}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                    {dest.description}
                  </p>
                  <ArrowUpRight size={16} color="var(--primary-bright)" className="dest-arrow" style={{ flexShrink: 0, transition: 'var(--transition-fast)' }} />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <style>{`
        .dest-card-btn:hover .dest-gradient-overlay {
          opacity: 0.72 !important;
          transform: scale(1.04);
        }
        .dest-card-btn:hover .dest-arrow {
          transform: translate(2px, -2px);
        }
      `}</style>
    </div>
  );
};

export default PopularDestinations;
