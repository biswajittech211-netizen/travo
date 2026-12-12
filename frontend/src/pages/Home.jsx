import React, { useState, useContext } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import TravelMethodSelector from '../components/TravelMethodSelector';
import SearchForm from '../components/SearchForm';
import PopularDestinations from '../components/PopularDestinations';
import { Shield, Award, Users, Sparkles, ArrowRight } from 'lucide-react';
import { getTomorrowISO } from '../utils/formatters';

const QUICK_ROUTES = [
  { label: 'Bhubaneswar → Bengaluru', mode: 'bus', source: 'Bhubaneswar', destination: 'Bengaluru', badge: 'Live RedBus' },
  { label: 'Bhubaneswar → Kolkata', mode: 'train', source: 'Bhubaneswar', destination: 'Kolkata', badge: 'Rail' },
  { label: 'Delhi → Mumbai', mode: 'flight', source: 'Delhi', destination: 'Mumbai', badge: 'Non-Stop' },
  { label: 'Bengaluru → Hyderabad', mode: 'cab', source: 'Bengaluru', destination: 'Hyderabad', badge: 'Outstation' }
];

const Home = () => {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') || 'bus';
  const [selectedMethod, setSelectedMethod] = useState(initialMode);
  const [searchDefaults, setSearchDefaults] = useState({
    source: 'Bhubaneswar',
    destination: 'Kolkata'
  });
  const navigate = useNavigate();
  const { addRecentSearch } = useContext(AuthContext);

  const handleSelectMethod = (methodId) => {
    setSelectedMethod(methodId);
  };

  const handleSelectDestination = (cityName) => {
    setSearchDefaults((prev) => ({
      source: prev.source.toLowerCase() === cityName.toLowerCase() ? (cityName === 'Bhubaneswar' ? 'Kolkata' : 'Bhubaneswar') : prev.source,
      destination: cityName
    }));
    const formElement = document.getElementById('search-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSearchSubmit = (params) => {
    addRecentSearch(params);
    const query = new URLSearchParams(params).toString();
    navigate(`/search?${query}`);
  };

  const handleQuickRoute = (route) => {
    const params = {
      mode: route.mode,
      source: route.source,
      destination: route.destination,
      date: getTomorrowISO(),
      passengers: 1
    };
    addRecentSearch(params);
    navigate(`/search?${new URLSearchParams(params).toString()}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
      {/* Hero Section */}
      <section
        style={{
          textAlign: 'center',
          padding: '2.25rem 1rem 0.75rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}
        className="animate-fade-in-up"
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.35rem 0.9rem',
            borderRadius: '999px',
            background: 'rgba(59, 130, 246, 0.12)',
            border: '1px solid rgba(59, 130, 246, 0.28)',
            color: 'var(--primary-bright)',
            fontSize: '0.78rem',
            fontWeight: 600
          }}
        >
          <Sparkles size={14} />
          <span>Multi-Modal Travel Price Comparison</span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.65rem)',
            fontWeight: 800,
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.03em',
            lineHeight: '1.1',
            margin: 0
          }}
        >
          Compare. Choose. <span className="gradient-text">Travel Smarter.</span>
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            color: 'var(--text-secondary)',
            maxWidth: '620px',
            lineHeight: '1.6'
          }}
        >
          Instantly compare fares across Bus, Train, Flight, Cab, and Self-Drive Car Rentals in one unified search.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '1.5rem',
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
            marginTop: '0.25rem',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Shield size={14} color="var(--primary-bright)" /> Secure Operator Redirects
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Award size={14} color="var(--secondary)" /> Verified Partners Only
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Users size={14} color="var(--accent-cyan)" /> Live Fare & Seat Signals
          </span>
        </div>
      </section>

      {/* Step 1: Select Travel Method */}
      <section>
        <TravelMethodSelector selectedMethod={selectedMethod} onSelectMethod={handleSelectMethod} />
      </section>

      {/* Step 2: Search Form */}
      <section id="search-form-section" className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <div
              style={{
                background: 'linear-gradient(180deg, var(--primary) 0%, var(--secondary) 100%)',
                width: '6px',
                height: '22px',
                borderRadius: '4px'
              }}
            />
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              2. Search{' '}
              <span style={{ textTransform: 'capitalize', color: 'var(--primary-bright)' }}>
                {selectedMethod.replace('_', ' ')}
              </span>{' '}
              Routes
            </h2>
          </div>
        </div>

        <SearchForm defaultValues={searchDefaults} travelMethod={selectedMethod} onSearch={handleSearchSubmit} />

        {/* Quick Route Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>Quick Try:</span>
          {QUICK_ROUTES.map((route) => (
            <button
              key={route.label + route.mode}
              type="button"
              onClick={() => handleQuickRoute(route)}
              className="quick-route-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.38rem 0.8rem',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-secondary)',
                fontSize: '0.78rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
            >
              <span>{route.label}</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  color: route.badge === 'Live RedBus' ? 'var(--accent-emerald)' : 'var(--primary-bright)',
                  background: route.badge === 'Live RedBus' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(59, 130, 246, 0.14)',
                  padding: '0.1rem 0.45rem',
                  borderRadius: '999px'
                }}
              >
                {route.badge}
              </span>
              <ArrowRight size={12} />
            </button>
          ))}
        </div>
      </section>

      {/* Popular Destinations Grid */}
      <section>
        <PopularDestinations onSelectDestination={handleSelectDestination} />
      </section>

      <style>{`
        .quick-route-pill:hover {
          background: rgba(59, 130, 246, 0.12) !important;
          border-color: rgba(59, 130, 246, 0.35) !important;
          color: var(--text-primary) !important;
        }
      `}</style>
    </div>
  );
};

export default Home;
