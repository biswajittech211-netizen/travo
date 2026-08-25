import React from 'react';
import { Compass } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass" style={{
      marginTop: '4rem',
      borderTop: '1px solid var(--border-glass)',
      padding: '3rem 2rem 2rem 2rem',
      backgroundColor: 'rgba(11, 15, 25, 0.85)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2.5rem',
        marginBottom: '2rem'
      }}>
        {/* Brand Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Compass size={20} color="var(--primary)" />
            <span style={{
              fontSize: '1.4rem',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-0.5px'
            }}>TRAVO</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
            The ultimate multi-modal travel price comparison platform. Compare buses, trains, flights, cabs, and car rentals to find the best way forward.
          </p>
        </div>

        {/* Links Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Travel Modes</h4>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>🚌 Bus Comparison</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>🚆 Train Scheduling</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>✈️ Flight Tickets</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>🚕 Cab Booking</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>🚗 Car Rentals</span>
        </div>

        {/* Disclaimer Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <h4 style={{ fontSize: '1rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>Important Disclaimer</h4>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            lineHeight: '1.6',
            background: 'rgba(59, 130, 246, 0.05)',
            borderLeft: '3px solid var(--primary)',
            padding: '0.5rem 0.75rem',
            borderRadius: '0 8px 8px 0'
          }}>
            Travo compares travel options and redirects you to the respective provider to complete your booking. We do not process transactions or bookings directly.
          </p>
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '1.5rem',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'between',
        alignItems: 'center',
        gap: '1rem',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ flexGrow: 1 }}>
          © {new Date().getFullYear()} Travo Inc. All rights reserved. Made for smart travelers.
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Contact Us</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
