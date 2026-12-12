import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import FilterPanel from '../components/FilterPanel';
import SortBar from '../components/SortBar';
import TravelCard from '../components/TravelCard';
import TravelDetails from '../components/TravelDetails';
import SearchForm from '../components/SearchForm';
import { formatTravelDate } from '../utils/formatters';
import {
  Edit2,
  AlertCircle,
  Bookmark,
  Check,
  Calendar,
  ArrowRight,
  Bus,
  Train,
  Plane,
  Car,
  Key,
  SlidersHorizontal,
  TrendingDown,
  Zap
} from 'lucide-react';

const MODE_TABS = [
  { id: 'bus', label: 'Bus', icon: <Bus size={15} /> },
  { id: 'train', label: 'Train', icon: <Train size={15} /> },
  { id: 'flight', label: 'Flight', icon: <Plane size={15} /> },
  { id: 'cab', label: 'Cab', icon: <Car size={15} /> },
  { id: 'car_rental', label: 'Car Rental', icon: <Key size={15} /> }
];

const LOADING_MESSAGES = [
  'Connecting to live provider feeds...',
  'Scanning active routes and schedules...',
  'Comparing real-time fares across operators...',
  'Analyzing seating and availability...',
  'Sorting best value options...'
];

const parseMinutes = (durationStr) => {
  if (!durationStr) return 999999;
  const h = durationStr.match(/(\d+)\s*h/);
  const m = durationStr.match(/(\d+)\s*m/);
  if (!h && !m) return 999999;
  return (h ? parseInt(h[1], 10) * 60 : 0) + (m ? parseInt(m[1], 10) : 0);
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { saveSearch, savedSearches, addRecentSearch } = useContext(AuthContext);

  const mode = searchParams.get('mode') || 'bus';
  const source = searchParams.get('source') || '';
  const destination = searchParams.get('destination') || '';
  const date = searchParams.get('date') || '';
  const rawReturnDate = searchParams.get('returnDate');
  const returnDate = rawReturnDate && rawReturnDate !== 'undefined' ? rawReturnDate : '';
  const passengers = Number(searchParams.get('passengers') || 1);

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [error, setError] = useState('');
  const [sort, setSort] = useState('cheapest');
  const [filters, setFilters] = useState({});
  const [isEditingSearch, setIsEditingSearch] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [selectedDetailsOption, setSelectedDetailsOption] = useState(null);
  const [availableProviders, setAvailableProviders] = useState([]);
  const [maxObservedPrice, setMaxObservedPrice] = useState(0);

  // Reset filters cleanly when route/mode changes
  const routeKey = `${mode}|${source}|${destination}|${date}`;
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);
  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey);
    setFilters({});
    setAvailableProviders([]);
    setMaxObservedPrice(0);
  }

  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 700);
    return () => clearInterval(interval);
  }, [loading]);

  const isSaved = savedSearches.some(
    (s) =>
      s.mode === mode &&
      s.source.toLowerCase() === source.toLowerCase() &&
      s.destination.toLowerCase() === destination.toLowerCase() &&
      s.date === date
  );

  useEffect(() => {
    let active = true;

    const fetchResults = async () => {
      if (!source || !destination || !date) {
        if (active) {
          setError('Invalid search parameters. Please configure route inputs.');
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError('');
      try {
        const paramsObj = { mode, source, destination, date, passengers, sort };
        for (const [key, val] of Object.entries(filters)) {
          if (val !== undefined && val !== null && val !== '' && val !== 'undefined') {
            paramsObj[key] = val;
          }
        }
        const queryParams = new URLSearchParams(paramsObj);
        const res = await axios.get(`/api/travel/search?${queryParams.toString()}`);
        if (!active) return;

        setResults(res.data);

        if (Object.keys(filters).length === 0) {
          const uniqueProviders = Array.from(new Set(res.data.map((item) => item.provider)));
          setAvailableProviders(uniqueProviders);
          const highest = res.data.reduce((max, item) => Math.max(max, Number(item.price) || 0), 0);
          setMaxObservedPrice(highest);
        }
      } catch (err) {
        console.error(err);
        if (active) {
          setError(err.response?.data?.message || 'Failed to fetch search results from server.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchResults();
    return () => {
      active = false;
    };
  }, [mode, source, destination, date, passengers, sort, filters]);

  const handleSaveSearchClick = async () => {
    if (isSaved) return;
    await saveSearch({ mode, source, destination, date, passengers });
  };

  const handleEditSearchSubmit = (newParams) => {
    setIsEditingSearch(false);
    setFilters({});
    addRecentSearch(newParams);
    navigate(`/search?${new URLSearchParams(newParams).toString()}`);
  };

  const handleSwitchMode = (nextMode) => {
    if (nextMode === mode) return;
    const nextParams = { mode: nextMode, source, destination, date, passengers };
    if (returnDate) nextParams.returnDate = returnDate;
    navigate(`/search?${new URLSearchParams(nextParams).toString()}`);
  };

  const getModeIcon = () => {
    switch (mode) {
      case 'bus': return <Bus size={20} />;
      case 'train': return <Train size={20} />;
      case 'flight': return <Plane size={20} style={{ transform: 'rotate(45deg)' }} />;
      case 'cab': return <Car size={20} />;
      case 'car_rental': return <Key size={20} />;
      default: return <Bus size={20} />;
    }
  };

  const cheapestOption = results.length > 0
    ? results.reduce((best, cur) => (cur.price < best.price ? cur : best), results[0])
    : null;
  const fastestOption = results.length > 0 && mode !== 'cab' && mode !== 'car_rental'
    ? results.reduce((best, cur) => (parseMinutes(cur.duration) < parseMinutes(best.duration) ? cur : best), results[0])
    : null;
  const hasLiveFares = results.some((r) => r.isLive);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      {/* Search Header Summary + Mode Switcher */}
      <section
        className="glass"
        style={{
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-glass)',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexWrap: 'wrap' }}>
            <div
              style={{
                background: 'rgba(59, 130, 246, 0.14)',
                border: '1px solid rgba(59, 130, 246, 0.28)',
                padding: '0.55rem',
                borderRadius: '12px',
                display: 'flex',
                color: 'var(--primary-bright)'
              }}
            >
              {getModeIcon()}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>{source}</span>
              <ArrowRight size={16} color="var(--text-muted)" />
              <span style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>{destination}</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                background: 'rgba(255,255,255,0.04)',
                padding: '0.35rem 0.8rem',
                borderRadius: '999px',
                border: '1px solid var(--border-glass)'
              }}
            >
              <Calendar size={14} color="var(--accent-cyan)" />
              <span>{formatTravelDate(date)}</span>
              {returnDate && (
                <>
                  <span>→</span>
                  <span>{formatTravelDate(returnDate)}</span>
                </>
              )}
              <span>•</span>
              <span>{passengers} {passengers === 1 ? 'Traveler' : 'Travelers'}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={handleSaveSearchClick}
              className="btn-secondary"
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.84rem',
                borderColor: isSaved ? 'rgba(16, 185, 129, 0.45)' : 'var(--border-glass)',
                color: isSaved ? 'var(--accent-emerald)' : 'var(--text-primary)'
              }}
              disabled={isSaved}
            >
              {isSaved ? <Check size={15} /> : <Bookmark size={15} />}
              <span>{isSaved ? 'Saved' : 'Save Search'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsEditingSearch(!isEditingSearch)}
              className="btn-premium"
              style={{ padding: '0.5rem 1.15rem', fontSize: '0.84rem' }}
            >
              <Edit2 size={14} />
              <span>{isEditingSearch ? 'Close Edit' : 'Modify Search'}</span>
            </button>
          </div>
        </div>

        {/* One-Click Multi-Modal Switcher */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '0.9rem'
          }}
        >
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600, marginRight: '0.25rem' }}>
            Compare Mode:
          </span>
          {MODE_TABS.map((tab) => {
            const active = tab.id === mode;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSwitchMode(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.4rem 0.85rem',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: active ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                  background: active ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255,255,255,0.03)',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  transition: 'var(--transition-fast)'
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Collapsed Search Form */}
        {isEditingSearch && (
          <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '1.25rem' }}>
            <SearchForm
              travelMethod={mode}
              defaultValues={{ source, destination, date, passengers, returnDate }}
              onSearch={handleEditSearchSubmit}
            />
          </div>
        )}
      </section>

      {/* Insights Summary Bar */}
      {!loading && !error && results.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {cheapestOption && (
              <div
                className="glass"
                style={{
                  padding: '0.55rem 0.95rem',
                  borderRadius: 'var(--radius-sm)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.82rem'
                }}
              >
                <TrendingDown size={15} color="var(--accent-emerald)" />
                <span style={{ color: 'var(--text-secondary)' }}>Lowest Fare:</span>
                <strong style={{ color: 'var(--accent-emerald)' }}>₹{Number(cheapestOption.price).toLocaleString()}</strong>
                <span style={{ color: 'var(--text-muted)' }}>({cheapestOption.provider})</span>
              </div>
            )}

            {fastestOption && (
              <div
                className="glass"
                style={{
                  padding: '0.55rem 0.95rem',
                  borderRadius: 'var(--radius-sm)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.82rem'
                }}
              >
                <Zap size={15} color="var(--accent-cyan)" />
                <span style={{ color: 'var(--text-secondary)' }}>Fastest:</span>
                <strong style={{ color: 'var(--accent-cyan)' }}>{fastestOption.duration}</strong>
              </div>
            )}

            {hasLiveFares && (
              <div
                className="glass"
                style={{
                  padding: '0.55rem 0.95rem',
                  borderRadius: 'var(--radius-sm)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.8rem',
                  color: 'var(--accent-amber)',
                  borderColor: 'rgba(245, 158, 11, 0.3)'
                }}
              >
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent-amber)' }} />
                <strong>Live RedBus Data Active</strong>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="btn-secondary mobile-filter-toggle"
            style={{ padding: '0.5rem 0.9rem', fontSize: '0.82rem', display: 'none' }}
          >
            <SlidersHorizontal size={14} />
            <span>{showMobileFilters ? 'Hide Filters' : 'Show Filters'}</span>
          </button>
        </div>
      )}

      {/* Main Results layout */}
      <div className="results-container-grid">
        <aside className={`filters-sidebar ${showMobileFilters ? 'filters-open' : ''}`}>
          <FilterPanel
            mode={mode}
            filters={filters}
            onChangeFilters={setFilters}
            providers={availableProviders}
            maxObservedPrice={maxObservedPrice}
          />
        </aside>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <SortBar activeSort={sort} onSortChange={setSort} resultCount={!loading ? results.length : undefined} />

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                className="glass"
                style={{
                  padding: '1rem 1.25rem',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem'
                }}
              >
                <div
                  className="spin-slow"
                  style={{
                    border: '3px solid rgba(255,255,255,0.08)',
                    borderTop: '3px solid var(--primary-bright)',
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    flexShrink: 0
                  }}
                />
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {LOADING_MESSAGES[loadingMsgIndex]}
                </span>
              </div>
              {[1, 2, 3].map((n) => (
                <div key={n} className="skeleton-shimmer" style={{ height: '165px', borderRadius: 'var(--radius-md)' }} />
              ))}
            </div>
          ) : error ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '4rem 2rem',
                gap: '1rem'
              }}
              className="glass-card"
            >
              <AlertCircle size={40} color="var(--accent-rose)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Search Error</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', maxWidth: '420px' }}>{error}</p>
            </div>
          ) : results.length === 0 ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '4.5rem 2rem',
                gap: '1.15rem'
              }}
              className="glass-card"
            >
              <AlertCircle size={44} color="var(--accent-amber)" />
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                  No Matching Options Found
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '460px', margin: '0.5rem auto 0 auto', lineHeight: '1.6' }}>
                  No {mode.replace('_', ' ')} services matched your current filters for <strong>{source} → {destination}</strong>.
                </p>
              </div>
              {Object.keys(filters).length > 0 && (
                <button type="button" onClick={() => setFilters({})} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
                  Clear Active Filters
                </button>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {results.map((opt) => (
                <TravelCard
                  key={opt._id}
                  option={opt}
                  passengers={passengers}
                  travelDate={date}
                  isCheapest={cheapestOption && opt._id === cheapestOption._id}
                  isFastest={fastestOption && opt._id === fastestOption._id}
                  onViewDetails={setSelectedDetailsOption}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {selectedDetailsOption && (
        <TravelDetails
          option={selectedDetailsOption}
          travelDate={date}
          passengers={passengers}
          onClose={() => setSelectedDetailsOption(null)}
        />
      )}

      <style>{`
        .results-container-grid {
          display: grid;
          grid-template-columns: 290px 1fr;
          gap: 1.75rem;
          align-items: start;
        }
        @media (max-width: 1024px) {
          .results-container-grid {
            grid-template-columns: 1fr;
          }
          .mobile-filter-toggle {
            display: inline-flex !important;
          }
          .filters-sidebar {
            display: none;
          }
          .filters-sidebar.filters-open {
            display: block;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchResults;
