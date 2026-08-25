import React, { useContext, useState } from 'react';
import { AuthContext } from '../App';
import { useNavigate } from 'react-router-dom';
import TravelCard from '../components/TravelCard';
import TravelDetails from '../components/TravelDetails';
import { User, Heart, Bookmark, History, Trash2, ArrowRight, Compass, ShieldAlert } from 'lucide-react';

const Dashboard = () => {
  const {
    user,
    favorites,
    savedSearches,
    recentSearches,
    removeSavedSearch,
    setIsAuthModalOpen,
    setAuthModalTab
  } = useContext(AuthContext);

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('favorites');
  const [selectedDetailsOption, setSelectedDetailsOption] = useState(null);

  if (!user) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '50vh',
        textAlign: 'center',
        padding: '2rem'
      }} className="glass-card animate-fade-in-up">
        <Compass size={48} color="var(--primary)" className="spin-slow" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
          Access Your Personal Dashboard
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '400px', margin: '0.75rem 0 1.75rem 0', lineHeight: '1.6' }}>
          Log in or create a free Travo account to bookmark favorite travel routes, save price comparison search forms, and view recent histories.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            className="btn-premium" 
            onClick={() => {
              setAuthModalTab('login');
              setIsAuthModalOpen(true);
            }}
          >
            Sign In Now
          </button>
          <button 
            className="btn-secondary" 
            onClick={() => {
              setAuthModalTab('register');
              setIsAuthModalOpen(true);
            }}
          >
            Create Account
          </button>
        </div>
      </div>
    );
  }

  const handleRunSearch = (searchItem) => {
    const query = new URLSearchParams({
      mode: searchItem.mode,
      source: searchItem.source,
      destination: searchItem.destination,
      date: searchItem.date,
      passengers: searchItem.passengers
    }).toString();
    navigate(`/search?${query}`);
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 3fr',
      gap: '2rem',
      alignItems: 'start'
    }} className="dashboard-grid">
      
      {/* Profile Sidebar */}
      <aside className="glass" style={{
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-glass)',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '1.25rem'
      }}>
        {/* User avatar circle */}
        <div style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
          color: 'white',
          fontSize: '2rem',
          fontWeight: 800,
          fontFamily: 'var(--font-heading)'
        }}>
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)', margin: 0 }}>
            {user.name}
          </h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{user.email}</span>
        </div>

        {/* Stats breakdown */}
        <div style={{
          width: '100%',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          fontSize: '0.85rem',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Favorite Options:</span>
            <strong style={{ color: 'var(--accent-rose)' }}>{favorites.length}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Saved Searches:</span>
            <strong style={{ color: 'var(--primary)' }}>{savedSearches.length}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Recent Routes:</span>
            <strong style={{ color: 'var(--accent-cyan)' }}>{recentSearches.length}</strong>
          </div>
        </div>
      </aside>

      {/* Main Panel Content */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Navigation Tabs */}
        <div className="glass" style={{
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-glass)',
          display: 'flex',
          overflow: 'hidden'
        }}>
          {[
            { id: 'favorites', label: 'Favorites', count: favorites.length, icon: <Heart size={16} /> },
            { id: 'saved', label: 'Saved Searches', count: savedSearches.length, icon: <Bookmark size={16} /> },
            { id: 'recent', label: 'Recent Searches', count: recentSearches.length, icon: <History size={16} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: '1rem',
                border: 'none',
                background: activeTab === tab.id ? 'rgba(255,255,255,0.03)' : 'transparent',
                borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : 'none',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'var(--transition-fast)'
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span style={{
                background: activeTab === tab.id ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                fontSize: '0.75rem',
                padding: '0.1rem 0.5rem',
                borderRadius: '10px'
              }}>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Tab contents */}
        <div>
          {/* TAB 1: FAVORITES */}
          {activeTab === 'favorites' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="animate-fade-in-up">
              {favorites.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <Heart size={32} color="var(--accent-rose)" style={{ marginBottom: '0.75rem' }} />
                  <h4>No favorited options yet</h4>
                  <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Click the heart icon on any travel card in search results to bookmark it here.</p>
                </div>
              ) : (
                favorites.map((opt) => (
                  <TravelCard 
                    key={opt._id}
                    option={opt}
                    onViewDetails={setSelectedDetailsOption}
                  />
                ))
              )}
            </div>
          )}

          {/* TAB 2: SAVED SEARCHES */}
          {activeTab === 'saved' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }} className="animate-fade-in-up">
              {savedSearches.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <Bookmark size={32} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
                  <h4>No saved searches</h4>
                  <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Save your route configurations during searches to retrieve them instantly here.</p>
                </div>
              ) : (
                savedSearches.map((search) => (
                  <div 
                    key={search._id} 
                    className="glass-card"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '1.25rem 1.5rem',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'capitalize', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                        <span>Mode: {search.mode}</span>
                        <span>•</span>
                        <span>{search.passengers} {search.passengers === 1 ? 'Passenger' : 'Passengers'}</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem' }}>
                        <strong style={{ fontSize: '1.1rem' }}>{search.source}</strong>
                        <ArrowRight size={14} color="var(--text-muted)" />
                        <strong style={{ fontSize: '1.1rem' }}>{search.destination}</strong>
                      </div>
                      
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Date: {new Date(search.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      {/* Delete */}
                      <button 
                        onClick={() => removeSavedSearch(search._id)}
                        style={{
                          background: 'rgba(244, 63, 94, 0.05)',
                          border: '1px solid rgba(244, 63, 94, 0.1)',
                          color: 'var(--accent-rose)',
                          padding: '0.5rem',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>

                      {/* Run Search */}
                      <button 
                        onClick={() => handleRunSearch(search)}
                        className="btn-premium"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                      >
                        <span>Run Search</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 3: RECENT HISTORY */}
          {activeTab === 'recent' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }} className="animate-fade-in-up">
              {recentSearches.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <History size={32} color="var(--accent-cyan)" style={{ marginBottom: '0.75rem' }} />
                  <h4>No recent histories</h4>
                  <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Perform travel searches from the home screen and they will stack here.</p>
                </div>
              ) : (
                recentSearches.map((search, idx) => (
                  <div 
                    key={idx} 
                    className="glass-card"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '1.25rem 1.5rem',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'capitalize', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                        <span>Mode: {search.mode}</span>
                        <span>•</span>
                        <span>{search.passengers} {search.passengers === 1 ? 'Passenger' : 'Passengers'}</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem' }}>
                        <strong style={{ fontSize: '1.1rem' }}>{search.source}</strong>
                        <ArrowRight size={14} color="var(--text-muted)" />
                        <strong style={{ fontSize: '1.1rem' }}>{search.destination}</strong>
                      </div>
                      
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Travel Date: {new Date(search.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>

                    <div>
                      <button 
                        onClick={() => handleRunSearch(search)}
                        className="btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                      >
                        <span>Repeat Search</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </section>

      {/* Details Modal */}
      {selectedDetailsOption && (
        <TravelDetails 
          option={selectedDetailsOption}
          onClose={() => setSelectedDetailsOption(null)}
        />
      )}

      <style>{`
        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
