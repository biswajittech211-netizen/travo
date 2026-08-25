import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../App';
import FilterPanel from '../components/FilterPanel';
import SortBar from '../components/SortBar';
import TravelCard from '../components/TravelCard';
import TravelDetails from '../components/TravelDetails';
import SearchForm from '../components/SearchForm';
import { Edit2, Sparkles, AlertCircle, Bookmark, Check, Calendar, ArrowRight, Bus, Train, Plane, Car, Key } from 'lucide-react';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { saveSearch, savedSearches } = useContext(AuthContext);

  // Read search criteria
  const mode = searchParams.get('mode') || 'bus';
  const source = searchParams.get('source') || '';
  const destination = searchParams.get('destination') || '';
  const date = searchParams.get('date') || '';
  const passengers = Number(searchParams.get('passengers') || 1);

  const loadingMessages = [
    'Connecting to live provider APIs...',
    'Scanning active routes and schedules...',
    'Fetching real-time fare data from operators...',
    'Comparing prices and calculating savings...',
    'Analyzing seating layout and availability...',
    'Sorting and presenting cheapest options...'
  ];

  // States
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [error, setError] = useState('');

  // Cycle through loading message status updates
  useEffect(() => {
    let interval;
    if (loading) {
      setLoadingMsgIndex(0);
      interval = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 700);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [loading]);
  const [sort, setSort] = useState('cheapest');
  const [filters, setFilters] = useState({});
  const [isEditingSearch, setIsEditingSearch] = useState(false);
  const [selectedDetailsOption, setSelectedDetailsOption] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  // Unique providers list from results
  const [availableProviders, setAvailableProviders] = useState([]);

  // Check if current search is already saved
  useEffect(() => {
    const checkIsSaved = () => {
      const match = savedSearches.some(
        s => s.mode === mode &&
             s.source.toLowerCase() === source.toLowerCase() &&
             s.destination.toLowerCase() === destination.toLowerCase() &&
             s.date === date
      );
      setIsSaved(match);
    };
    checkIsSaved();
  }, [savedSearches, mode, source, destination, date]);

  // Fetch results whenever search details, sort, or filters update
  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      setError('');
      try {
        // Construct query parameters
        const queryParams = new URLSearchParams({
          mode,
          source,
          destination,
          date,
          passengers,
          sort,
          ...filters
        });

        const res = await axios.get(`/api/travel/search?${queryParams.toString()}`);
        setResults(res.data);

        // If this is the initial load, compute the unique providers list
        if (Object.keys(filters).length === 0) {
          const uniqueProviders = Array.from(new Set(res.data.map(item => item.provider)));
          setAvailableProviders(uniqueProviders);
        }
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to fetch search results from server.');
      } finally {
        setLoading(false);
      }
    };

    if (source && destination && date) {
      fetchResults();
    } else {
      setError('Invalid search parameters. Please configure route inputs.');
      setLoading(false);
    }
  }, [mode, source, destination, date, passengers, sort, filters]);

  const handleSortChange = (newSort) => {
    setSort(newSort);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSaveSearchClick = async () => {
    const success = await saveSearch({ mode, source, destination, date, passengers });
    if (success) {
      setIsSaved(true);
    }
  };

  const handleEditSearchSubmit = (newParams) => {
    setIsEditingSearch(false);
    setFilters({});
    const query = new URLSearchParams(newParams).toString();
    navigate(`/search?${query}`);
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Search Header Summary (Expandable to Edit) */}
      <section className="glass" style={{
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-glass)',
        padding: '1.25rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {/* Summary Route info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              padding: '0.5rem',
              borderRadius: '50%',
              display: 'flex',
              color: 'var(--primary)'
            }}>
              {getModeIcon()}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>{source}</span>
              <ArrowRight size={16} color="var(--text-muted)" />
              <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>{destination}</span>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              background: 'rgba(255,255,255,0.02)',
              padding: '0.3rem 0.75rem',
              borderRadius: '16px',
              border: '1px solid var(--border-glass)'
            }}>
              <Calendar size={14} color="var(--accent-cyan)" />
              <span>{new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              <span>•</span>
              <span>{passengers} {passengers === 1 ? 'Passenger' : 'Passengers'}</span>
            </div>
          </div>

          {/* Action buttons (Edit & Save Search) */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => setIsSaved(!isSaved ? handleSaveSearchClick() : null)}
              className="btn-secondary"
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.85rem',
                borderColor: isSaved ? 'var(--accent-emerald)' : 'var(--border-glass)',
                color: isSaved ? 'var(--accent-emerald)' : 'var(--text-primary)'
              }}
              disabled={isSaved}
            >
              {isSaved ? <Check size={16} /> : <Bookmark size={16} />}
              <span>{isSaved ? 'Search Saved' : 'Save Search'}</span>
            </button>

            <button 
              onClick={() => setIsEditingSearch(!isEditingSearch)} 
              className="btn-premium"
              style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}
            >
              <Edit2 size={14} />
              <span>{isEditingSearch ? 'Cancel Edit' : 'Edit Search'}</span>
            </button>
          </div>
        </div>

        {/* Collapsed Search Form */}
        {isEditingSearch && (
          <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
            <SearchForm 
              travelMethod={mode}
              defaultValues={{ source, destination, date, passengers }}
              onSearch={handleEditSearchSubmit}
            />
          </div>
        )}
      </section>

      {/* Main Results layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 3fr',
        gap: '2rem',
        alignItems: 'start'
      }} className="results-container-grid">
        
        {/* Sidebar: Filters */}
        <aside className="filters-sidebar">
          <FilterPanel 
            mode={mode}
            filters={filters}
            onChangeFilters={handleFilterChange}
            providers={availableProviders}
          />
        </aside>

        {/* Main listings */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Sorting */}
          <SortBar 
            activeSort={sort}
            onSortChange={handleSortChange}
          />

          {/* Loader */}
          {loading ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '6rem 2rem',
              gap: '1rem'
            }} className="glass-card">
              <div className="spin-slow" style={{
                border: '4px solid rgba(255,255,255,0.05)',
                borderTop: '4px solid var(--primary)',
                width: '50px',
                height: '50px',
                borderRadius: '50%'
              }}></div>
              <span style={{ 
                fontSize: '0.9rem', 
                color: 'var(--text-secondary)', 
                fontWeight: 500, 
                transition: 'opacity 0.2s ease-in-out', 
                minHeight: '1.25rem',
                textAlign: 'center'
              }}>
                {loadingMessages[loadingMsgIndex]}
              </span>
            </div>
          ) : error ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: '4rem 2rem',
              gap: '1rem'
            }} className="glass-card">
              <AlertCircle size={40} color="var(--accent-rose)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Oops! Search Failed</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: '400px' }}>{error}</p>
            </div>
          ) : results.length === 0 ? (
            // Empty State
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: '5rem 2rem',
              gap: '1.25rem'
            }} className="glass-card">
              <AlertCircle size={48} color="var(--accent-amber)" />
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                  No Options Available
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '450px', margin: '0.5rem auto 0 auto', lineHeight: '1.6' }}>
                  We couldn't find any direct services for <strong>{source} → {destination}</strong> on the requested criteria. Try adjusting your filters, selection brackets, or select another date.
                </p>
              </div>
            </div>
          ) : (
            // Results list
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {results.map((opt) => (
                <TravelCard 
                  key={opt._id}
                  option={opt}
                  onViewDetails={setSelectedDetailsOption}
                />
              ))}
            </div>
          )}

        </section>

      </div>

      {/* Details Modal overlay */}
      {selectedDetailsOption && (
        <TravelDetails 
          option={selectedDetailsOption}
          onClose={() => setSelectedDetailsOption(null)}
        />
      )}

      <style>{`
        @media (max-width: 1024px) {
          .results-container-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchResults;
