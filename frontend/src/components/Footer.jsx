import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Bus, Train, Plane, Car, Key } from 'lucide-react';

const Footer = () => {
  const modeLinks = [
    { id: 'bus', label: 'Bus Comparison', icon: <Bus size={14} /> },
    { id: 'train', label: 'Train Schedules', icon: <Train size={14} /> },
    { id: 'flight', label: 'Flight Tickets', icon: <Plane size={14} /> },
    { id: 'cab', label: 'Outstation Cabs', icon: <Car size={14} /> },
    { id: 'car_rental', label: 'Self-Drive Rentals', icon: <Key size={14} /> }
  ];

  return (
    <footer
      className="glass"
      style={{
        marginTop: '4rem',
        borderTop: '1px solid var(--border-glass)',
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: 'none',
        padding: '3rem 2rem 2rem 2rem',
        backgroundColor: 'rgba(8, 12, 22, 0.9)'
      }}
    >
      <div
        style={{
          maxWidth: '1260px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2rem'
        }}
      >
        {/* Brand Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Compass size={20} color="var(--primary-bright)" />
            <span
              className="gradient-text"
              style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                fontFamily: 'var(--font-heading)',
                letterSpacing: '-0.5px'
              }}
            >
              TRAVO
            </span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.65' }}>
            Multi-modal travel fare comparison across buses, trains, flights, cabs, and self-drive rentals from one unified dashboard.
          </p>
        </div>

        {/* Links Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.3rem' }}>Travel Modes</h4>
          {modeLinks.map((m) => (
            <Link
              key={m.id}
              to={`/?mode=${m.id}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                transition: 'var(--transition-fast)'
              }}
            >
              <span style={{ color: 'var(--primary-bright)' }}>{m.icon}</span>
              <span>{m.label}</span>
            </Link>
          ))}
        </div>

        {/* Disclaimer Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-cyan)', marginBottom: '0.2rem' }}>Redirection Notice</h4>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.84rem',
              lineHeight: '1.65',
              background: 'rgba(59, 130, 246, 0.06)',
              borderLeft: '3px solid var(--primary)',
              padding: '0.75rem 0.9rem',
              borderRadius: '0 8px 8px 0'
            }}
          >
            Travo compares fares across verified operators and redirects you to the provider’s official platform to complete your booking safely.
          </p>
        </div>
      </div>

      {/* Bottom Row */}
      <div
        style={{
          maxWidth: '1260px',
          margin: '0 auto',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontSize: '0.8rem',
          color: 'var(--text-muted)'
        }}
      >
        <div>© {new Date().getFullYear()} Travo. Multi-Modal Travel Comparison Platform.</div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <span>Zero Booking Fees</span>
          <span>Direct Operator Redirects</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
