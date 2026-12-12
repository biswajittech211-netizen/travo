import React, { useState } from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

const getBasePriceLimit = (mode) => {
  if (mode === 'flight') return 15000;
  if (mode === 'cab') return 10000;
  if (mode === 'car_rental') return 6000;
  return 3000;
};

const FilterPanel = ({ mode, filters, onChangeFilters, providers = [], maxObservedPrice = 0 }) => {
  const priceLimit = Math.max(getBasePriceLimit(mode), Math.ceil((maxObservedPrice || 0) / 500) * 500);

  const [maxPrice, setMaxPrice] = useState(filters.maxPrice ? Number(filters.maxPrice) : priceLimit);
  const [rating, setRating] = useState(filters.rating ? Number(filters.rating) : 0);
  const [timeBracket, setTimeBracket] = useState(filters.departureTimeBracket || '');
  const [selectedProviders, setSelectedProviders] = useState(filters.provider ? filters.provider.split(',') : []);

  const [ac, setAc] = useState(filters.ac || '');
  const [sleeper, setSleeper] = useState(filters.sleeper || '');
  const [trainClass, setTrainClass] = useState(filters.trainClass || '');
  const [flightStops, setFlightStops] = useState(filters.flightStops !== undefined ? String(filters.flightStops) : '');
  const [cabCategory, setCabCategory] = useState(filters.vehicleCategory || '');
  const [rentalTrans, setRentalTrans] = useState(filters.transmission || '');
  const [rentalSeats, setRentalSeats] = useState(filters.seatingCapacity ? String(filters.seatingCapacity) : '');

  const [prevSync, setPrevSync] = useState({ mode, priceLimit, filters });
  if (
    prevSync.mode !== mode ||
    prevSync.priceLimit !== priceLimit ||
    prevSync.filters !== filters
  ) {
    setPrevSync({ mode, priceLimit, filters });
    setMaxPrice(filters.maxPrice ? Number(filters.maxPrice) : priceLimit);
    setRating(filters.rating ? Number(filters.rating) : 0);
    setTimeBracket(filters.departureTimeBracket || '');
    setSelectedProviders(filters.provider ? filters.provider.split(',') : []);
    setAc(filters.ac || '');
    setSleeper(filters.sleeper || '');
    setTrainClass(filters.trainClass || '');
    setFlightStops(filters.flightStops !== undefined ? String(filters.flightStops) : '');
    setCabCategory(filters.vehicleCategory || '');
    setRentalTrans(filters.transmission || '');
    setRentalSeats(filters.seatingCapacity ? String(filters.seatingCapacity) : '');
  }

  const handleApply = () => {
    const updated = {};
    if (maxPrice < priceLimit) updated.maxPrice = maxPrice;
    if (rating > 0) updated.rating = rating;
    if (timeBracket) updated.departureTimeBracket = timeBracket;
    if (selectedProviders.length > 0) updated.provider = selectedProviders.join(',');

    if (mode === 'bus') {
      if (ac !== '') updated.ac = ac;
      if (sleeper !== '') updated.sleeper = sleeper;
    } else if (mode === 'train') {
      if (trainClass !== '') updated.trainClass = trainClass;
    } else if (mode === 'flight') {
      if (flightStops !== '') updated.flightStops = flightStops;
    } else if (mode === 'cab') {
      if (cabCategory !== '') updated.vehicleCategory = cabCategory;
    } else if (mode === 'car_rental') {
      if (rentalTrans !== '') updated.transmission = rentalTrans;
      if (rentalSeats !== '') updated.seatingCapacity = rentalSeats;
    }

    onChangeFilters(updated);
  };

  const handleProviderToggle = (name) => {
    setSelectedProviders((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
    );
  };

  const handleClear = () => {
    setMaxPrice(priceLimit);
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

  const activeCount = Object.keys(filters).length;

  const chipStyle = (isActive, accentColor = 'var(--primary)') => ({
    flex: 1,
    padding: '0.45rem 0.55rem',
    fontSize: '0.78rem',
    fontWeight: 600,
    borderRadius: '8px',
    border: isActive ? `1px solid ${accentColor}` : '1px solid var(--border-glass)',
    background: isActive ? 'rgba(59, 130, 246, 0.18)' : 'rgba(255, 255, 255, 0.03)',
    color: isActive ? '#ffffff' : 'var(--text-secondary)',
    cursor: 'pointer',
    transition: 'var(--transition-fast)'
  });

  return (
    <div
      className="glass"
      style={{
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-glass)',
        padding: '1.35rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.35rem',
        width: '100%'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--border-glass)',
          paddingBottom: '0.75rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <SlidersHorizontal size={17} color="var(--primary-bright)" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Filters</h3>
          {activeCount > 0 && (
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                background: 'var(--primary)',
                color: '#fff',
                padding: '0.1rem 0.45rem',
                borderRadius: '999px'
              }}
            >
              {activeCount}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleClear}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--accent-rose)',
            cursor: 'pointer',
            fontSize: '0.78rem',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem'
          }}
        >
          <RotateCcw size={12} />
          <span>Reset</span>
        </button>
      </div>

      {/* Price Slider */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Max Price</span>
          <span style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>
            {maxPrice >= priceLimit ? `Any (up to ₹${priceLimit.toLocaleString()})` : `₹${maxPrice.toLocaleString()}`}
          </span>
        </div>
        <input
          type="range"
          min={200}
          max={priceLimit}
          step={mode === 'flight' || mode === 'cab' || priceLimit > 5000 ? 200 : 50}
          value={Math.min(maxPrice, priceLimit)}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--primary)' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          <span>₹200</span>
          <span>₹{priceLimit.toLocaleString()}</span>
        </div>
      </div>

      {/* Departure Time Brackets */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Departure Time</span>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
          {[
            { id: 'morning', label: 'Morning', sub: '5am–12pm' },
            { id: 'afternoon', label: 'Afternoon', sub: '12pm–5pm' },
            { id: 'evening', label: 'Evening', sub: '5pm–12am' },
            { id: 'night', label: 'Night', sub: '12am–5am' }
          ].map((item) => {
            const active = timeBracket === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTimeBracket(active ? '' : item.id)}
                style={{
                  padding: '0.45rem 0.5rem',
                  borderRadius: '8px',
                  border: active ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                  cursor: 'pointer',
                  background: active ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255,255,255,0.03)',
                  color: active ? '#ffffff' : 'var(--text-primary)',
                  transition: 'var(--transition-fast)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '0.1rem'
                }}
              >
                <span style={{ fontSize: '0.76rem', fontWeight: 600 }}>{item.label}</span>
                <span style={{ fontSize: '0.68rem', color: active ? '#dbeafe' : 'var(--text-muted)' }}>{item.sub}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Provider Checkboxes */}
      {providers.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Operators / Airlines</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '155px', overflowY: 'auto', paddingRight: '4px' }}>
            {providers.map((pName) => (
              <label key={pName} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.82rem', cursor: 'pointer', color: 'var(--text-primary)' }}>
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
        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Minimum Rating</span>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          {[3.5, 4.0, 4.5].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setRating(rating === val ? 0 : val)}
              style={chipStyle(rating === val, 'var(--secondary)')}
            >
              ★ {val}+
            </button>
          ))}
        </div>
      </div>

      {/* Mode Specific Filters */}
      {mode === 'bus' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>Bus Comfort</span>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button type="button" onClick={() => setAc(ac === 'true' ? '' : 'true')} style={chipStyle(ac === 'true', 'var(--accent-cyan)')}>
              AC Bus
            </button>
            <button type="button" onClick={() => setAc(ac === 'false' ? '' : 'false')} style={chipStyle(ac === 'false', 'var(--accent-cyan)')}>
              Non-AC
            </button>
          </div>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button type="button" onClick={() => setSleeper(sleeper === 'true' ? '' : 'true')} style={chipStyle(sleeper === 'true', 'var(--accent-cyan)')}>
              Sleeper
            </button>
            <button type="button" onClick={() => setSleeper(sleeper === 'false' ? '' : 'false')} style={chipStyle(sleeper === 'false', 'var(--accent-cyan)')}>
              Seater
            </button>
          </div>
        </div>
      )}

      {mode === 'train' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--primary-bright)' }}>Train Class</span>
          <select
            value={trainClass}
            onChange={(e) => setTrainClass(e.target.value)}
            className="form-input"
            style={{ padding: '0.55rem 0.75rem', fontSize: '0.82rem' }}
          >
            <option value="">All Classes (Default Fare)</option>
            <option value="SL">Sleeper Class (SL)</option>
            <option value="3A">AC 3 Tier (3A)</option>
            <option value="2A">AC 2 Tier (2A)</option>
            <option value="1A">AC 1st Class (1A)</option>
            <option value="CC">AC Chair Car (CC)</option>
            <option value="EC">Executive Chair Car (EC)</option>
          </select>
        </div>
      )}

      {mode === 'flight' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--secondary)' }}>Flight Stops</span>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            {['0', '1'].map((stops) => (
              <button
                key={stops}
                type="button"
                onClick={() => setFlightStops(flightStops === stops ? '' : stops)}
                style={chipStyle(flightStops === stops, 'var(--secondary)')}
              >
                {stops === '0' ? 'Non-Stop' : '1 Stop'}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'cab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-amber)' }}>Vehicle Type</span>
          <select
            value={cabCategory}
            onChange={(e) => setCabCategory(e.target.value)}
            className="form-input"
            style={{ padding: '0.55rem 0.75rem', fontSize: '0.82rem' }}
          >
            <option value="">All Categories</option>
            <option value="Economy">Economy (Hatchback)</option>
            <option value="Sedan">Sedan (Dzire, Etios)</option>
            <option value="SUV">SUV (Innova, Ertiga)</option>
            <option value="Premium">Premium Luxury</option>
          </select>
        </div>
      )}

      {mode === 'car_rental' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-rose)' }}>Car Preferences</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Transmission</span>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              {['Manual', 'Automatic'].map((trans) => (
                <button
                  key={trans}
                  type="button"
                  onClick={() => setRentalTrans(rentalTrans === trans ? '' : trans)}
                  style={chipStyle(rentalTrans === trans, 'var(--accent-rose)')}
                >
                  {trans}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Seating Capacity</span>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              {['5', '7'].map((seats) => (
                <button
                  key={seats}
                  type="button"
                  onClick={() => setRentalSeats(rentalSeats === seats ? '' : seats)}
                  style={chipStyle(rentalSeats === seats, 'var(--accent-rose)')}
                >
                  {seats} Seats
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={handleApply}
        className="btn-premium"
        style={{ width: '100%', padding: '0.7rem', fontSize: '0.9rem', marginTop: '0.25rem' }}
      >
        Apply Filters
      </button>
    </div>
  );
};

export default FilterPanel;
