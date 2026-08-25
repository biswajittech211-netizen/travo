import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Calendar, Users, RefreshCw, AlertTriangle } from 'lucide-react';

const SearchForm = ({ defaultValues = {}, travelMethod, onSearch }) => {
  const [source, setSource] = useState(defaultValues.source || '');
  const [destination, setDestination] = useState(defaultValues.destination || '');
  const [date, setDate] = useState(defaultValues.date || '');
  const [passengers, setPassengers] = useState(defaultValues.passengers || 1);
  const [showReturn, setShowReturn] = useState(false);
  const [returnDate, setReturnDate] = useState(defaultValues.returnDate || '');

  // Suggestions state
  const [cities, setCities] = useState([]);
  const [sourceSuggestions, setSourceSuggestions] = useState([]);
  const [destSuggestions, setDestSuggestions] = useState([]);
  const [showSourceDropdown, setShowSourceDropdown] = useState(false);
  const [showDestDropdown, setShowDestDropdown] = useState(false);
  
  // Validation error state
  const [error, setError] = useState('');

  // Fetch destinations from backend for suggestions
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get('/api/travel/destinations');
        setCities(res.data.map(c => c.name));
      } catch (err) {
        console.error('Error fetching destinations:', err);
        // Fallback popular cities
        setCities(['Bhubaneswar', 'Kolkata', 'Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune']);
      }
    };
    fetchDestinations();
  }, []);

  // Update form inputs when defaults change (e.g. popular destination click)
  useEffect(() => {
    if (defaultValues.source) setSource(defaultValues.source);
    if (defaultValues.destination) setDestination(defaultValues.destination);
  }, [defaultValues]);

  // Handle source suggestions
  const handleSourceChange = (e) => {
    const val = e.target.value;
    setSource(val);
    if (val.trim() === '') {
      setSourceSuggestions([]);
    } else {
      const filtered = cities.filter(c => c.toLowerCase().includes(val.toLowerCase()));
      setSourceSuggestions(filtered);
    }
  };

  // Handle destination suggestions
  const handleDestChange = (e) => {
    const val = e.target.value;
    setDestination(val);
    if (val.trim() === '') {
      setDestSuggestions([]);
    } else {
      const filtered = cities.filter(c => c.toLowerCase().includes(val.toLowerCase()));
      setDestSuggestions(filtered);
    }
  };

  const handleSwap = () => {
    const temp = source;
    setSource(destination);
    setDestination(temp);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!travelMethod) {
      setError('Please select a travel method first!');
      return;
    }
    if (!source || source.trim() === '') {
      setError('Please select departure source.');
      return;
    }
    if (!destination || destination.trim() === '') {
      setError('Please select arrival destination.');
      return;
    }
    if (!date) {
      setError('Please select travel date.');
      return;
    }
    if (source.trim().toLowerCase() === destination.trim().toLowerCase()) {
      setError('Departure and destination locations cannot be identical!');
      return;
    }

    onSearch({
      mode: travelMethod,
      source,
      destination,
      date,
      passengers,
      returnDate: showReturn ? returnDate : undefined
    });
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="glass" 
      style={{
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        border: '1px solid var(--border-glass)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}
    >
      {/* Error alert */}
      {error && (
        <div style={{
          background: 'rgba(244, 63, 94, 0.1)',
          border: '1px solid rgba(244, 63, 94, 0.2)',
          color: 'var(--accent-rose)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.75rem 1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.9rem'
        }}>
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Main inputs row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr 1fr 1fr',
        gap: '1.25rem',
        alignItems: 'end',
        flexWrap: 'wrap'
      }} className="form-grid">
        
        {/* Source Dropdown input */}
        <div className="form-input-container">
          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>From</label>
          <div style={{ position: 'relative' }}>
            <MapPin size={16} color="var(--primary)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="E.g. Bhubaneswar"
              value={source}
              onChange={handleSourceChange}
              onFocus={() => setShowSourceDropdown(true)}
              onBlur={() => setTimeout(() => setShowSourceDropdown(false), 200)}
            />
            {showSourceDropdown && sourceSuggestions.length > 0 && (
              <ul className="suggestions-list">
                {sourceSuggestions.map((item, idx) => (
                  <li 
                    key={idx} 
                    className="suggestion-item"
                    onMouseDown={() => setSource(item)}
                  >
                    <span>{item}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>City</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Swap button */}
        <button 
          type="button"
          onClick={handleSwap}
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
            transition: 'var(--transition-fast)',
            marginBottom: '4px'
          }}
          className="swap-btn-hover"
        >
          <RefreshCw size={16} />
        </button>

        {/* Destination Dropdown input */}
        <div className="form-input-container">
          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>To</label>
          <div style={{ position: 'relative' }}>
            <MapPin size={16} color="var(--secondary)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="E.g. Kolkata"
              value={destination}
              onChange={handleDestChange}
              onFocus={() => setShowDestDropdown(true)}
              onBlur={() => setTimeout(() => setShowDestDropdown(false), 200)}
            />
            {showDestDropdown && destSuggestions.length > 0 && (
              <ul className="suggestions-list">
                {destSuggestions.map((item, idx) => (
                  <li 
                    key={idx} 
                    className="suggestion-item"
                    onMouseDown={() => setDestination(item)}
                  >
                    <span>{item}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>City</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Journey Date */}
        <div className="form-input-container">
          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Departure Date</label>
          <div style={{ position: 'relative' }}>
            <Calendar size={16} color="var(--accent-cyan)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            <input
              type="date"
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]} // restrict past dates
            />
          </div>
        </div>

        {/* Passengers */}
        <div className="form-input-container">
          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Passengers</label>
          <div style={{ position: 'relative' }}>
            <Users size={16} color="var(--accent-rose)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="number"
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              min={1}
              max={10}
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
            />
          </div>
        </div>

      </div>

      {/* Return trip configurations */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        paddingTop: '1.25rem'
      }} className="form-footer-flex">
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input 
            type="checkbox"
            id="returnCheck"
            checked={showReturn}
            onChange={(e) => setShowReturn(e.target.checked)}
            style={{ width: '16px', height: '16px', cursor: 'pointer' }}
          />
          <label htmlFor="returnCheck" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            Add Return Date (Round Trip)
          </label>
          
          {showReturn && (
            <div style={{ position: 'relative', marginLeft: '1rem' }}>
              <input
                type="date"
                className="form-input"
                style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={date || new Date().toISOString().split('T')[0]}
              />
            </div>
          )}
        </div>

        {/* Submit */}
        <button type="submit" className="btn-premium" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', alignSelf: 'flex-end' }}>
          <Search size={18} />
          <span>Compare Prices</span>
        </button>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .form-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .swap-btn-hover {
            display: none !important; /* hide swap on mid screens to keep grid layout */
          }
        }
        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr !important;
          }
          .form-footer-flex {
            flex-direction: column;
            align-items: flex-start !important;
          }
          .form-footer-flex button {
            width: 100%;
            justify-content: center;
          }
        }
        .swap-btn-hover:hover {
          color: var(--primary) !important;
          border-color: var(--primary) !important;
          transform: rotate(180deg);
        }
      `}</style>
    </form>
  );
};

export default SearchForm;
