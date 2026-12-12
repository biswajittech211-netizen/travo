import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { formatTravelDate } from '../utils/formatters';
import { Compass, ShieldAlert, ArrowRight, ExternalLink, Pause, Play, Copy, Check } from 'lucide-react';

const ProviderRedirect = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(4);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  const stateData = location.state || {
    providerName: 'External Provider',
    bookingUrl: 'https://www.google.com',
    mode: 'bus',
    price: 0,
    source: 'Departure',
    destination: 'Destination',
    date: '',
    passengers: 1
  };

  const { providerName, bookingUrl, mode, price, source, destination, date, passengers = 1 } = stateData;
  const supportsUrlPrefill = bookingUrl.includes('redbus.in/bus-tickets/');

  useEffect(() => {
    if (!location.state) {
      const timer = setTimeout(() => {
        navigate('/');
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (paused) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((c) => c - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      window.location.href = bookingUrl;
    }
  }, [countdown, paused, bookingUrl, location.state, navigate]);

  const handleInstantRedirect = () => {
    window.location.href = bookingUrl;
  };

  const handleCopyItinerary = async () => {
    const text = `${source} to ${destination}${date ? ` on ${formatTravelDate(date)}` : ''} (${passengers} ${passengers === 1 ? 'Traveler' : 'Travelers'}, ${mode.replace('_', ' ')})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Clipboard copy failed:', err);
    }
  };

  const progressPct = ((4 - countdown) / 4) * 100;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '58vh',
        maxWidth: '580px',
        margin: '1.5rem auto',
        textAlign: 'center',
        padding: '2.25rem'
      }}
      className="glass-card pulse-glow"
    >
      {/* Brand link */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.65rem' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 4px 16px rgba(59, 130, 246, 0.4)'
          }}
        >
          <Compass className="spin-slow" size={26} color="white" />
        </div>

        <ArrowRight size={18} color="var(--text-muted)" />

        <div
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid var(--border-glass-strong)',
            padding: '0.65rem 1.15rem',
            borderRadius: '12px',
            fontWeight: 700,
            color: 'var(--accent-cyan)'
          }}
        >
          {providerName}
        </div>
      </div>

      {/* Title */}
      <h2 style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>
        {paused ? (
          'Auto-redirect Paused'
        ) : (
          <>
            Redirecting in <span className="gradient-text" style={{ fontSize: '2.1rem' }}>{countdown}s</span>
          </>
        )}
      </h2>

      {/* Progress bar */}
      <div
        style={{
          width: '100%',
          height: '5px',
          background: 'rgba(255,255,255,0.08)',
          borderRadius: '999px',
          overflow: 'hidden',
          marginBottom: '1.15rem'
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            background: 'linear-gradient(90deg, var(--accent-cyan), var(--primary), var(--secondary))',
            transition: 'width 0.8s ease'
          }}
        />
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.15rem', lineHeight: '1.6' }}>
        {supportsUrlPrefill
          ? `Opening ${providerName} with your ${source} → ${destination} route and date pre-filled.`
          : `Taking you to ${providerName}. Because external booking sites restrict cross-site form access, copy your trip details below if needed.`}
      </p>

      {/* Disclosure Banner */}
      <div
        style={{
          background: 'rgba(245, 158, 11, 0.06)',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          borderRadius: 'var(--radius-md)',
          padding: '0.9rem 1.15rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem',
          alignItems: 'center',
          color: 'var(--accent-amber)',
          fontSize: '0.82rem',
          marginBottom: '1.5rem',
          lineHeight: '1.5'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}>
          <ShieldAlert size={15} />
          <span>Redirection Disclosure</span>
        </div>
        <span>
          Travo compares travel options and redirects you to the respective provider to complete your booking. We do not process payments directly.
        </span>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', width: '100%' }}>
        <button
          type="button"
          onClick={handleInstantRedirect}
          className="btn-premium"
          style={{ width: '100%', padding: '0.85rem', fontSize: '0.95rem' }}
        >
          <span>Continue to {providerName}</span>
          <ExternalLink size={16} />
        </button>

        <div style={{ display: 'flex', gap: '0.65rem', width: '100%', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleCopyItinerary}
            className="btn-secondary"
            style={{ flex: 1, padding: '0.7rem', fontSize: '0.84rem' }}
          >
            {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
            <span>{copied ? 'Copied!' : 'Copy Trip Info'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="btn-secondary"
            style={{ flex: 1, padding: '0.7rem', fontSize: '0.84rem' }}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
            <span>{paused ? 'Resume' : 'Pause Timer'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-secondary"
            style={{ flex: 1, padding: '0.7rem', fontSize: '0.84rem' }}
          >
            Go Back
          </button>
        </div>
      </div>

      {/* Footer summary */}
      <div
        style={{
          marginTop: '1.65rem',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '1rem',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap'
        }}
      >
        <span style={{ textTransform: 'uppercase', fontWeight: 700, color: 'var(--primary-bright)' }}>
          {mode.replace('_', ' ')}
        </span>
        <span>•</span>
        <span>
          <strong>{source}</strong> → <strong>{destination}</strong>
        </span>
        {date && (
          <>
            <span>•</span>
            <span>{formatTravelDate(date)}</span>
          </>
        )}
        <span>•</span>
        <span>
          Est. <strong>₹{Number(price).toLocaleString()}</strong>
        </span>
      </div>
    </div>
  );
};

export default ProviderRedirect;
