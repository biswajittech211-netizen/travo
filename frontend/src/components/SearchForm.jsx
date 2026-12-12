import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Calendar, Users, ArrowLeftRight, AlertTriangle } from 'lucide-react';
import { getTodayISO, getTomorrowISO } from '../utils/formatters';

const FALLBACK_CITIES = [
  'Bhubaneswar',
  'Kolkata',
  'Delhi',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Pune'
];

const SearchForm = ({ defaultValues = {}, travelMethod, onSearch }) => {
  const [source, setSource] = useState(defaultValues.source || '');
  const [destination, setDestination] = useState(defaultValues.destination || '');
  const [date, setDate] = useState(defaultValues.date || getTomorrowISO());
  const [passengers, setPassengers] = useState(defaultValues.passengers || 1);
  const [showReturn, setShowReturn] = useState(Boolean(defaultValues.returnDate));
  const [returnDate, setReturnDate] = useState(defaultValues.returnDate || '');

  // Track previous defaultValues to sync without set-state-in-effect warnings
  const [prevDefaults, setPrevDefaults] = useState({
    source: defaultValues.source,
    destination: defaultValues.destination
  });
  if (
    defaultValues.source !== prevDefaults.source ||
    defaultValues.destination !== prevDefaults.destination
  ) {
    setPrevDefaults({
      source: defaultValues.source,
      destination: defaultValues.destination
    });
    if (defaultValues.source !== undefined) setSource(defaultValues.source);
    if (defaultValues.destination !== undefined) setDestination(defaultValues.destination);
  }

  // Suggestions state
  const [cities, setCities] = useState(FALLBACK_CITIES);
  const [showSourceDropdown, setShowSourceDropdown] = useState(false);
  const [showDestDropdown, setShowDestDropdown] = useState(false);

  // Validation error state
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const fetchDestinations = async () => {
      try {
        const res = await axios.get('/api/travel/destinations');
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setCities(res.data.map((c) => c.name));
        }
      } catch (err) {
        console.error('Error fetching destinations:', err);
      }
    };
    fetchDestinations();
    return () => {
      active = false;
    };
  }, []);

  const getFilteredCities = (inputVal, excludeVal) => {
    const q = (inputVal || '').trim().toLowerCase();
    const exclude = (excludeVal || '').trim().toLowerCase();
    const pool = cities.filter((c) => c.toLowerCase() !== exclude);
    if (!q) return pool;
    const matches = pool.filter((c) => c.toLowerCase().includes(q));
    return matches.length > 0 ? matches : pool;
  };

  const sourceSuggestions = getFilteredCities(source, destination);
  const destSuggestions = getFilteredCities(destination, source);

  const handleSwap = () => {
    setSource(destination);
    setDestination(source);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!travelMethod) {
      setError('Please select a travel mode first.');
      return;
    }
    if (!source.trim()) {
      setError('Please enter a departure city.');
      return;
    }
    if (!destination.trim()) {
      setError('Please enter a destination city.');
      return;
    }
    if (!date) {
      setError('Please select a departure date.');
      return;
    }
    if (source.trim().toLowerCase() === destination.trim().toLowerCase()) {
      setError('Departure and destination cities cannot be identical.');
      return;
    }
    if (showReturn && returnDate && returnDate < date) {
      setError('Return date cannot be earlier than departure date.');
      return;
    }

    const payload = {
      mode: travelMethod,
      source: source.trim(),
      destination: destination.trim(),
      date,
      passengers: Number(passengers) || 1
    };
    if (showReturn && returnDate) {
      payload.returnDate = returnDate;
    }
    onSearch(payload);
  };

  const todayISO = getTodayISO();

  return (
    <form
      onSubmit={handleSubmit}
      className="glass"
      style={{
        borderRadius: 'var(--radius-lg)',
        padding: '1.75rem',
        border: '1px solid var(--border-glass)',
        boxShadow: '0 20px 44px rgba(0, 0, 0, 0.42)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.35rem'
      }}
    >
      {error && (
        <div
          role="alert"
          style={{
            background: 'rgba(244, 63, 94, 0.12)',
            border: '1px solid rgba(244, 63, 94, 0.28)',
            color: '#fda4af',
            borderRadius: 'var(--radius-sm)',
            padding: '0.75rem 1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            fontSize: '0.88rem'
          }}
        >
          <AlertTriangle size={17} color="var(--accent-rose)" />
          <span>{error}</span>
        </div>
      )}

      {/* Main inputs row */}
      <div className="form-grid">
        {/* Source */}
        <div className="form-input-container">
          <label htmlFor="search-source" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            From
          </label>
          <div style={{ position: 'relative' }}>
            <MapPin
              size={16}
              color="var(--primary-bright)"
              style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            />
            <input
              id="search-source"
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.45rem' }}
              placeholder="Departure city"
              value={source}
              onChange={(e) => {
                setSource(e.target.value);
                setShowSourceDropdown(true);
              }}
              onFocus={() => setShowSourceDropdown(true)}
              onBlur={() => setTimeout(() => setShowSourceDropdown(false), 180)}
              onKeyDown={(e) => e.key === 'Escape' && setShowSourceDropdown(false)}
              autoComplete="off"
            />
            {showSourceDropdown && sourceSuggestions.length > 0 && (
              <ul className="suggestions-list">
                {sourceSuggestions.map((item) => (
                  <li
                    key={item}
                    className="suggestion-item"
                    onMouseDown={() => {
                      setSource(item);
                      setShowSourceDropdown(false);
                    }}
                  >
                    <span>{item}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>City</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Swap button */}
        <div className="swap-btn-wrapper">
          <button
            type="button"
            onClick={handleSwap}
            title="Swap origin and destination"
            aria-label="Swap origin and destination"
            className="swap-btn-hover"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-glass)',
              color: 'var(--text-secondary)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
          >
            <ArrowLeftRight size={16} />
          </button>
        </div>

        {/* Destination */}
        <div className="form-input-container">
          <label htmlFor="search-dest" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            To
          </label>
          <div style={{ position: 'relative' }}>
            <MapPin
              size={16}
              color="var(--secondary)"
              style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            />
            <input
              id="search-dest"
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.45rem' }}
              placeholder="Destination city"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setShowDestDropdown(true);
              }}
              onFocus={() => setShowDestDropdown(true)}
              onBlur={() => setTimeout(() => setShowDestDropdown(false), 180)}
              onKeyDown={(e) => e.key === 'Escape' && setShowDestDropdown(false)}
              autoComplete="off"
            />
            {showDestDropdown && destSuggestions.length > 0 && (
              <ul className="suggestions-list">
                {destSuggestions.map((item) => (
                  <li
                    key={item}
                    className="suggestion-item"
                    onMouseDown={() => {
                      setDestination(item);
                      setShowDestDropdown(false);
                    }}
                  >
                    <span>{item}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>City</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Journey Date */}
        <div className="form-input-container">
          <label htmlFor="search-date" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Departure Date
          </label>
          <div style={{ position: 'relative' }}>
            <Calendar
              size={16}
              color="var(--accent-cyan)"
              style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            />
            <input
              id="search-date"
              type="date"
              className="form-input"
              style={{ paddingLeft: '2.45rem' }}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={todayISO}
            />
          </div>
        </div>

        {/* Passengers */}
        <div className="form-input-container">
          <label htmlFor="search-passengers" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Travelers
          </label>
          <div style={{ position: 'relative' }}>
            <Users
              size={16}
              color="var(--accent-rose)"
              style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            />
            <input
              id="search-passengers"
              type="number"
              className="form-input"
              style={{ paddingLeft: '2.45rem' }}
              min={1}
              max={10}
              value={passengers}
              onChange={(e) => setPassengers(Math.max(1, Math.min(10, Number(e.target.value) || 1)))}
            />
          </div>
        </div>
      </div>

      {/* Footer row */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          paddingTop: '1.15rem'
        }}
        className="form-footer-flex"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <input
            type="checkbox"
            id="returnCheck"
            checked={showReturn}
            onChange={(e) => setShowReturn(e.target.checked)}
            style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: 'var(--primary)' }}
          />
          <label htmlFor="returnCheck" style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            Add Return Date (Round Trip)
          </label>

          {showReturn && (
            <input
              type="date"
              className="form-input"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem', width: 'auto' }}
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              min={date || todayISO}
            />
          )}
        </div>

        <button type="submit" className="btn-premium" style={{ padding: '0.8rem 1.75rem', fontSize: '0.95rem' }}>
          <Search size={17} />
          <span>Compare Prices</span>
        </button>
      </div>

      <style>{`
        .form-grid {
          display: grid;
          grid-template-columns: 1.25fr auto 1.25fr 1fr 0.75fr;
          gap: 0.9rem;
          align-items: end;
        }
        .swap-btn-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          padding-bottom: 3px;
        }
        .swap-btn-hover:hover {
          color: var(--primary-bright) !important;
          border-color: var(--primary) !important;
          background: rgba(59, 130, 246, 0.14) !important;
          transform: rotate(180deg);
        }
        @media (max-width: 1024px) {
          .form-grid {
            grid-template-columns: 1fr auto 1fr;
          }
        }
        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .swap-btn-wrapper {
            padding-bottom: 0;
          }
          .form-footer-flex {
            flex-direction: column;
            align-items: stretch !important;
          }
          .form-footer-flex button {
            width: 100%;
          }
        }
      `}</style>
    </form>
  );
};

export default SearchForm;
