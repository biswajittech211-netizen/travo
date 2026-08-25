import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Compass, ShieldAlert, ArrowRight, ExternalLink } from 'lucide-react';

const ProviderRedirect = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(3);

  // Fallback defaults if page refreshed without route state
  const stateData = location.state || {
    providerName: 'External Provider',
    bookingUrl: 'https://www.google.com',
    mode: 'bus',
    price: 0,
    source: 'Departure',
    destination: 'Destination'
  };

  const { providerName, bookingUrl, mode, price, source, destination } = stateData;

  useEffect(() => {
    // If no booking url, send them back home
    if (!location.state) {
      const timer = setTimeout(() => {
        navigate('/');
      }, 3000);
      return () => clearTimeout(timer);
    }

    // Countdown logic
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Redirect
      window.location.href = bookingUrl;
    }
  }, [countdown, bookingUrl, location.state, navigate]);

  const handleInstantRedirect = () => {
    window.location.href = bookingUrl;
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      maxWidth: '550px',
      margin: '2rem auto',
      textAlign: 'center',
      padding: '2.5rem'
    }} className="glass-card pulse-glow">
      
      {/* Brand logo connection */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)'
        }}>
          <Compass className="spin-slow" size={28} color="white" />
        </div>
        
        <div style={{
          width: '40px',
          height: '1px',
          background: 'var(--border-glass)',
          position: 'relative'
        }}>
          <ArrowRight size={14} color="var(--text-muted)" style={{ position: 'absolute', top: '-7px', left: '12px' }} />
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid var(--border-glass)',
          padding: '0.75rem 1.25rem',
          borderRadius: '12px',
          fontWeight: 700,
          color: 'var(--accent-cyan)'
        }}>
          {providerName}
        </div>
      </div>

      {/* Redirect Alert Title */}
      <h2 style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '0.75rem' }}>
        Redirecting in <span className="gradient-text" style={{ fontSize: '2.2rem' }}>{countdown}</span>...
      </h2>
      
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
        We are preparing your itinerary details to search on <strong>{providerName}</strong>. 
        You will compare final availability and complete booking directly on their platform.
      </p>

      {/* Redirection Policy Statement Banner */}
      <div style={{
        background: 'rgba(245, 158, 11, 0.05)',
        border: '1px solid rgba(245, 158, 11, 0.15)',
        borderRadius: 'var(--radius-md)',
        padding: '1rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        alignItems: 'center',
        color: 'var(--accent-amber)',
        fontSize: '0.85rem',
        marginBottom: '2rem',
        lineHeight: '1.5'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}>
          <ShieldAlert size={16} />
          <span>Redirection Disclosure</span>
        </div>
        <span>
          “Travo compares travel options and redirects you to the respective provider to complete your booking. We do not handle booking transactions directly.”
        </span>
      </div>

      {/* Manual Redirect buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
        <button 
          onClick={handleInstantRedirect}
          className="btn-premium"
          style={{ width: '100%', padding: '0.85rem', justifyContent: 'center', fontSize: '0.95rem' }}
        >
          <span>Go to {providerName} Website</span>
          <ExternalLink size={16} />
        </button>

        <button 
          onClick={() => navigate(-1)}
          className="btn-secondary"
          style={{ width: '100%', padding: '0.85rem', justifyContent: 'center', fontSize: '0.95rem' }}
        >
          Go Back
        </button>
      </div>

      {/* Routing details summary card footer */}
      <div style={{
        marginTop: '2rem',
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '1rem',
        width: '100%'
      }}>
        Route: <strong>{source}</strong> to <strong>{destination}</strong> • Estimated: <strong>₹{price}</strong>
      </div>

    </div>
  );
};

export default ProviderRedirect;
