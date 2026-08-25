import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, Shield, Sparkles } from 'lucide-react';

const FilterPanel = ({ mode, filters, onChangeFilters, providers = [] }) => {
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice || 10000);
  const [rating, setRating] = useState(filters.rating || 0);
  const [timeBracket, setTimeBracket] = useState(filters.departureTimeBracket || '');
  const [selectedProviders, setSelectedProviders] = useState(filters.provider ? filters.provider.split(',') : []);

  // Mode-specific states
  const [ac, setAc] = useState(filters.ac || '');
  const [sleeper, setSleeper] = useState(filters.sleeper || '');
  const [trainClass, setTrainClass] = useState(filters.trainClass || '');
  const [flightStops, setFlightStops] = useState(filters.flightStops !== undefined ? filters.flightStops : '');
  const [cabCategory, setCabCategory] = useState(filters.vehicleCategory || '');
  const [rentalTrans, setRentalTrans] = useState(filters.transmission || '');
  const [rentalSeats, setRentalSeats] = useState(filters.seatingCapacity || '');

  // Keep internal states in sync with external updates
  useEffect(() => {
    setMaxPrice(filters.maxPrice || 10000);
    setRating(filters.rating || 0);
    setTimeBracket(filters.departureTimeBracket || '');
    setSelectedProviders(filters.provider ? filters.provider.split(',') : []);
    setAc(filters.ac || '');
    setSleeper(filters.sleeper || '');
    setTrainClass(filters.trainClass || '');
    setFlightStops(filters.flightStops !== undefined ? filters.flightStops : '');
    setCabCategory(filters.vehicleCategory || '');
    setRentalTrans(filters.transmission || '');
    setRentalSeats(filters.seatingCapacity || '');
  }, [filters]);

  const handleApply = () => {
    const updated = {
      maxPrice,
      rating: rating > 0 ? rating : undefined,
      departureTimeBracket: timeBracket || undefined,
      provider: selectedProviders.length > 0 ? selectedProviders.join(',') : undefined,
      // Reset mode specific
      ac: mode === 'bus' && ac !== '' ? ac : undefined,
      sleeper: mode === 'bus' && sleeper !== '' ? sleeper : undefined,
      trainClass: mode === 'train' && trainClass !== '' ? trainClass : undefined,
      flightStops: mode === 'flight' && flightStops !== '' ? flightStops : undefined,
      vehicleCategory: mode === 'cab' && cabCategory !== '' ? cabCategory : undefined,
      transmission: mode === 'car_rental' && rentalTrans !== '' ? rentalTrans : undefined,
      seatingCapacity: mode === 'car_rental' && rentalSeats !== '' ? rentalSeats : undefined
    };
    onChangeFilters(updated);
  };

  const handleProviderToggle = (name) => {
    let next;
    if (selectedProviders.includes(name)) {
      next = selectedProviders.filter(p => p !== name);
    } else {
      next = [...selectedProviders, name];
    }
    setSelectedProviders(next);
  };

  const handleClear = () => {
    setMaxPrice(10000);
    setRating(0);
    setTimeBracket('');
    setSelectedProviders([]);
    setAc('');
    setSleeper('');
    setTrainClass('');
    setFlightStops('');
    setCabCategory('');
    setRentalTrans('');
    setRentalSeats('');
    onChangeFilters({});
  };

  // Get max limit label for price slider based on mode
  const getPriceLimit = () => {
    if (mode === 'flight') return 15000;
    if (mode === 'cab') return 10000;
    if (mode === 'car_rental') return 6000;
    return 3000;
  };

  return (
    <div className="glass" style={{
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-glass)',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      width: '100%'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <SlidersHorizontal size={18} color="var(--primary)" />
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Filters</h4>
        </div>
        <button 
          onClick={handleClear}
          style={{ background: 'none', border: 'none', color: 'var(--accent-rose)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}
        >
          Clear All
        </button>
      </div>

      {/* Price Slider */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Max Price</span>
          <span style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>₹{maxPrice}</span>
        </div>
        <input 
          type="range" 
          min={0}
          max={getPriceLimit()}
          step={mode === 'flight' || mode === 'cab' ? 200 : 50}
          value={maxPrice} 
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--primary)' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>₹0</span>
          <span>₹{getPriceLimit()}</span>
        </div>
      </div>

      {/* Departure Time Brackets */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Departure Time</span>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          {[
            { id: 'morning', label: '🌅 Morning (5am-12pm)' },
            { id: 'afternoon', label: '☀️ Afternoon (12pm-5pm)' },
            { id: 'evening', label: '🌆 Evening (5pm-12am)' },
            { id: 'night', label: '🌌 Night (12am-5am)' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTimeBracket(timeBracket === item.id ? '' : item.id)}
              style={{
                padding: '0.4rem',
                fontSize: '0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-glass)',
                cursor: 'pointer',
                background: timeBracket === item.id ? 'var(--primary)' : 'rgba(255,255,255,0.02)',
                color: timeBracket === item.id ? 'white' : 'var(--text-primary)',
                transition: 'var(--transition-fast)'
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Provider List Checkboxes */}
      {providers.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Provider / Airline</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '150px', overflowY: 'auto', paddingRight: '4px' }}>
            {providers.map((pName, idx) => (
              <label key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                <input 
                  type="checkbox"
                  checked={selectedProviders.includes(pName)}
                  onChange={() => handleProviderToggle(pName)}
                  style={{ width: '14px', height: '14px', accentColor: 'var(--primary)' }}
                />
                <span>{pName}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Ratings filter */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Minimum Rating</span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[3.5, 4.0, 4.5].map((val) => (
            <button
              key={val}
              onClick={() => setRating(rating === val ? 0 : val)}
              style={{
                flex: 1,
                padding: '0.4rem 0.5rem',
                fontSize: '0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-glass)',
                cursor: 'pointer',
                background: rating === val ? 'var(--secondary)' : 'rgba(255,255,255,0.02)',
                color: rating === val ? 'white' : 'var(--text-primary)',
                transition: 'var(--transition-fast)'
              }}
            >
              ★ {val}+
            </button>
          ))}
        </div>
      </div>

      {/* MODE SPECIFIC FILTERS */}
      
      {/* 1. Bus Filters */}
      {mode === 'bus' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>Bus Configurations</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setAc(ac === 'true' ? '' : 'true')}
              style={{
                flex: 1,
                padding: '0.4rem',
                fontSize: '0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-glass)',
                background: ac === 'true' ? 'rgba(6, 182, 212, 0.2)' : 'transparent',
                borderColor: ac === 'true' ? 'var(--accent-cyan)' : 'var(--border-glass)',
                cursor: 'pointer'
              }}
            >
              AC Bus
            </button>
            <button
              onClick={() => setAc(ac === 'false' ? '' : 'false')}
              style={{
                flex: 1,
                padding: '0.4rem',
                fontSize: '0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-glass)',
                background: ac === 'false' ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                borderColor: ac === 'false' ? 'rgba(255,255,255,0.2)' : 'var(--border-glass)',
                cursor: 'pointer'
              }}
            >
              Non-AC
            </button>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setSleeper(sleeper === 'true' ? '' : 'true')}
              style={{
                flex: 1,
                padding: '0.4rem',
                fontSize: '0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-glass)',
                background: sleeper === 'true' ? 'rgba(6, 182, 212, 0.2)' : 'transparent',
                borderColor: sleeper === 'true' ? 'var(--accent-cyan)' : 'var(--border-glass)',
                cursor: 'pointer'
              }}
            >
              Sleeper
            </button>
            <button
              onClick={() => setSleeper(sleeper === 'false' ? '' : 'false')}
              style={{
                flex: 1,
                padding: '0.4rem',
                fontSize: '0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-glass)',
                background: sleeper === 'false' ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                borderColor: sleeper === 'false' ? 'rgba(255,255,255,0.2)' : 'var(--border-glass)',
                cursor: 'pointer'
              }}
            >
              Seater
            </button>
          </div>
        </div>
      )}

      {/* 2. Train Filters */}
      {mode === 'train' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>Train Classes</span>
          <select 
            value={trainClass} 
            onChange={(e) => setTrainClass(e.target.value)}
            className="form-input"
            style={{ padding: '0.5rem', fontSize: '0.8rem' }}
          >
            <option value="">All Classes</option>
            <option value="SL">Sleeper Class (SL)</option>
            <option value="3A">AC 3 Tier (3A)</option>
            <option value="2A">AC 2 Tier (2A)</option>
            <option value="1A">AC 1st Class (1A)</option>
            <option value="CC">AC Chair Car (CC)</option>
          </select>
        </div>
      )}

      {/* 3. Flight Filters */}
      {mode === 'flight' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--secondary)' }}>Stops</span>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {['0', '1'].map((stops) => (
              <button
                key={stops}
                onClick={() => setFlightStops(flightStops === stops ? '' : stops)}
                style={{
                  flex: 1,
                  padding: '0.4rem',
                  fontSize: '0.75rem',
                  borderRadius: '6px',
                  border: '1px solid var(--border-glass)',
                  background: flightStops === stops ? 'var(--secondary)' : 'transparent',
                  cursor: 'pointer'
                }}
              >
                {stops === '0' ? 'Non-Stop' : '1 Stop'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. Cab Filters */}
      {mode === 'cab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-amber)' }}>Vehicle Type</span>
          <select 
            value={cabCategory} 
            onChange={(e) => setCabCategory(e.target.value)}
            className="form-input"
            style={{ padding: '0.5rem', fontSize: '0.8rem' }}
          >
            <option value="">All Categories</option>
            <option value="Economy">Economy (Hatchback)</option>
            <option value="Sedan">Sedan (Dzire, Etios)</option>
            <option value="SUV">SUV (Innova, Ertiga)</option>
            <option value="Premium">Premium Luxury</option>
          </select>
        </div>
      )}

      {/* 5. Car Rental Filters */}
      {mode === 'car_rental' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-rose)' }}>Car Preferences</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Transmission</span>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {['Manual', 'Automatic'].map((trans) => (
                <button
                  key={trans}
                  onClick={() => setRentalTrans(rentalTrans === trans ? '' : trans)}
                  style={{
                    flex: 1,
                    padding: '0.4rem',
                    fontSize: '0.75rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-glass)',
                    background: rentalTrans === trans ? 'var(--accent-rose)' : 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  {trans}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Seating Capacity</span>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {['5', '7'].map((seats) => (
                <button
                  key={seats}
                  onClick={() => setRentalSeats(rentalSeats === seats ? '' : seats)}
                  style={{
                    flex: 1,
                    padding: '0.4rem',
                    fontSize: '0.75rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-glass)',
                    background: rentalSeats === seats ? 'var(--accent-rose)' : 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  {seats} Seats
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Apply Button */}
      <button 
        onClick={handleApply} 
        className="btn-premium"
        style={{ width: '100%', padding: '0.6rem', fontSize: '0.9rem', justifyContent: 'center', marginTop: '0.5rem' }}
      >
        Apply Filters
      </button>

    </div>
  );
};

export default FilterPanel;
