import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import TravelMethodSelector from '../components/TravelMethodSelector';
import SearchForm from '../components/SearchForm';
import PopularDestinations from '../components/PopularDestinations';
import { Compass, Shield, Award, Users } from 'lucide-react';

const Home = () => {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [searchDefaults, setSearchDefaults] = useState({ source: 'Bhubaneswar', destination: '' });
  const navigate = useNavigate();
  const { addRecentSearch } = useContext(AuthContext);

  const handleSelectMethod = (methodId) => {
    setSelectedMethod(methodId);
  };

  const handleSelectDestination = (cityName) => {
    setSearchDefaults(prev => ({
      ...prev,
      destination: cityName
    }));
    // If no method selected yet, auto-focus bus or keep it visible
    if (!selectedMethod) {
      setSelectedMethod('bus');
    }
    // Scroll smoothly to form
    const formElement = document.getElementById('search-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (searchParams) => {
    // Add to user's recent searches in context (if logged in)
    addRecentSearch(searchParams);

    // Navigate to SearchResults page with query strings
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/search?${query}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '3rem 1rem 2rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem'
      }} className="animate-fade-in-up">
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          fontFamily: 'var(--font-heading)',
          letterSpacing: '-1.5px',
          lineHeight: '1.1',
          margin: 0
        }}>
          Compare. Choose. <span className="gradient-text">Travel.</span>
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          lineHeight: '1.6',
          margin: '0.5rem 0'
        }}>
          Find the best way to travel at the best price. Compare routes across Bus, Train, Flight, Cab, and Rental networks.
        </p>

        <div style={{
          display: 'flex',
          gap: '1.5rem',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          marginTop: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Shield size={14} color="var(--primary)" /> 100% Secure Redirects
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Award size={14} color="var(--secondary)" /> Verified Operators Only
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Users size={14} color="var(--accent-cyan)" /> Live Seat Counts
          </span>
        </div>
      </section>

      {/* Step 1: Select Travel Method */}
      <section>
        <TravelMethodSelector 
          selectedMethod={selectedMethod}
          onSelectMethod={handleSelectMethod}
        />
      </section>

      {/* Step 2: Search Form */}
      {selectedMethod && (
        <section id="search-form-section" className="animate-fade-in-up" style={{ animationDuration: '0.4s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <div style={{
              background: 'var(--primary)',
              width: '8px',
              height: '24px',
              borderRadius: '4px'
            }} />
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              Enter Journey Details for <span style={{ textTransform: 'capitalize', color: 'var(--primary)' }}>{selectedMethod.replace('_', ' ')}</span>
            </h3>
          </div>
          <SearchForm 
            defaultValues={searchDefaults}
            travelMethod={selectedMethod}
            onSearch={handleSearchSubmit}
          />
        </section>
      )}

      {/* Popular Destinations Grid */}
      <section>
        <PopularDestinations 
          onSelectDestination={handleSelectDestination}
        />
      </section>

    </div>
  );
};

export default Home;
