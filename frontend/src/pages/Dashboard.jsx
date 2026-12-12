import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import TravelCard from '../components/TravelCard';
import TravelDetails from '../components/TravelDetails';
import { formatTravelDate } from '../utils/formatters';
import { Heart, Bookmark, History, Trash2, ArrowRight, Compass } from 'lucide-react';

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
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '52vh',
          textAlign: 'center',
          padding: '2.5rem'
        }}
        className="glass-card animate-fade-in-up"
      >
        <Compass size={48} color="var(--primary-bright)" className="spin-slow" style={{ marginBottom: '1.25rem' }} />
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
          Access Your Personal Dashboard
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', maxWidth: '420px', margin: '0.75rem 0 1.75rem 0', lineHeight: '1.6' }}>
          Sign in or create a free Travo account to bookmark favorite travel routes, save searches, and revisit recent comparisons.
        </p>
        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            type="button"
            className="btn-premium"
            onClick={() => {
              setAuthModalTab('login');
              setIsAuthModalOpen(true);
            }}
          >
            Sign In
          </button>
          <button
            type="button"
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
      passengers: searchItem.passengers || 1
    }).toString();
    navigate(`/search?${query}`);
  };

  return (
    <div className="dashboard-grid">
      {/* Profile Sidebar */}
      <aside
        className="glass"
        style={{
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-glass)',
          padding: '1.65rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '1.25rem'
        }}
      >
        <div
          style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 8px 22px rgba(59, 130, 246, 0.35)',
            color: 'white',
            fontSize: '1.9rem',
            fontWeight: 800,
            fontFamily: 'var(--font-heading)'
          }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)', margin: 0 }}>
            {user.name}
          </h3>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{user.email}</span>
        </div>

        <div
          style={{
            width: '100%',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.7rem',
            fontSize: '0.85rem',
            textAlign: 'left'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Favorite Options</span>
            <strong style={{ color: 'var(--accent-rose)' }}>{favorites.length}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Saved Searches</span>
            <strong style={{ color: 'var(--primary-bright)' }}>{savedSearches.length}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Recent Routes</span>
            <strong style={{ color: 'var(--accent-cyan)' }}>{recentSearches.length}</strong>
          </div>
        </div>

        <button type="button" onClick={() => navigate('/')} className="btn-secondary" style={{ width: '100%', fontSize: '0.84rem', padding: '0.6rem' }}>
          Explore New Routes
        </button>
      </aside>

      {/* Main Panel */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
        <div
          className="glass"
          style={{
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-glass)',
            display: 'flex',
            overflow: 'hidden'
          }}
        >
          {[
            { id: 'favorites', label: 'Favorites', count: favorites.length, icon: <Heart size={15} /> },
            { id: 'saved', label: 'Saved Searches', count: savedSearches.length, icon: <Bookmark size={15} /> },
            { id: 'recent', label: 'Recent Searches', count: recentSearches.length, icon: <History size={15} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: '0.95rem 0.75rem',
                border: 'none',
                background: activeTab === tab.id ? 'rgba(59, 130, 246, 0.08)' : 'transparent',
                borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                transition: 'var(--transition-fast)'
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span
                style={{
                  background: activeTab === tab.id ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                  color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                  fontSize: '0.72rem',
                  padding: '0.1rem 0.48rem',
                  borderRadius: '999px'
                }}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div>
          {activeTab === 'favorites' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="animate-fade-in-up">
              {favorites.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <Heart size={32} color="var(--accent-rose)" style={{ marginBottom: '0.75rem' }} />
                  <h4 style={{ color: 'var(--text-primary)' }}>No favorited options yet</h4>
                  <p style={{ fontSize: '0.84rem', margin: '0.35rem 0 1.25rem 0' }}>
                    Click the heart icon on any travel option in search results to bookmark it here.
                  </p>
                  <button type="button" onClick={() => navigate('/')} className="btn-premium" style={{ fontSize: '0.85rem' }}>
                    Browse Routes
                  </button>
                </div>
              ) : (
                favorites.map((opt) => (
                  <TravelCard key={opt._id} option={opt} onViewDetails={setSelectedDetailsOption} />
                ))
              )}
            </div>
          )}

          {activeTab === 'saved' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }} className="animate-fade-in-up">
              {savedSearches.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <Bookmark size={32} color="var(--primary-bright)" style={{ marginBottom: '0.75rem' }} />
                  <h4 style={{ color: 'var(--text-primary)' }}>No saved searches</h4>
                  <p style={{ fontSize: '0.84rem', margin: '0.35rem 0 1.25rem 0' }}>
                    Click “Save Search” on any results page to retrieve it here anytime.
                  </p>
                  <button type="button" onClick={() => navigate('/')} className="btn-premium" style={{ fontSize: '0.85rem' }}>
                    Start a Search
                  </button>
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
                      padding: '1.2rem 1.4rem',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'capitalize', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                        <span>Mode: {search.mode.replace('_', ' ')}</span>
                        <span>•</span>
                        <span>{search.passengers} {search.passengers === 1 ? 'Traveler' : 'Travelers'}</span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.25rem' }}>
                        <strong style={{ fontSize: '1.08rem' }}>{search.source}</strong>
                        <ArrowRight size={14} color="var(--text-muted)" />
                        <strong style={{ fontSize: '1.08rem' }}>{search.destination}</strong>
                      </div>

                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Date: {formatTravelDate(search.date)}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.65rem' }}>
                      <button
                        type="button"
                        onClick={() => removeSavedSearch(search._id)}
                        aria-label="Delete saved search"
                        style={{
                          background: 'rgba(244, 63, 94, 0.08)',
                          border: '1px solid rgba(244, 63, 94, 0.2)',
                          color: 'var(--accent-rose)',
                          padding: '0.55rem',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRunSearch(search)}
                        className="btn-premium"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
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

          {activeTab === 'recent' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }} className="animate-fade-in-up">
              {recentSearches.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <History size={32} color="var(--accent-cyan)" style={{ marginBottom: '0.75rem' }} />
                  <h4 style={{ color: 'var(--text-primary)' }}>No recent searches</h4>
                  <p style={{ fontSize: '0.84rem', margin: '0.35rem 0 1.25rem 0' }}>
                    Your latest route comparisons will automatically appear here.
                  </p>
                  <button type="button" onClick={() => navigate('/')} className="btn-premium" style={{ fontSize: '0.85rem' }}>
                    Compare Routes
                  </button>
                </div>
              ) : (
                recentSearches.map((search, idx) => (
                  <div
                    key={search._id || idx}
                    className="glass-card"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '1.2rem 1.4rem',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'capitalize', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                        <span>Mode: {search.mode.replace('_', ' ')}</span>
                        <span>•</span>
                        <span>{search.passengers} {search.passengers === 1 ? 'Traveler' : 'Travelers'}</span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.25rem' }}>
                        <strong style={{ fontSize: '1.08rem' }}>{search.source}</strong>
                        <ArrowRight size={14} color="var(--text-muted)" />
                        <strong style={{ fontSize: '1.08rem' }}>{search.destination}</strong>
                      </div>

                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Travel Date: {formatTravelDate(search.date)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRunSearch(search)}
                      className="btn-secondary"
                      style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
                    >
                      <span>Repeat Search</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {selectedDetailsOption && (
        <TravelDetails option={selectedDetailsOption} onClose={() => setSelectedDetailsOption(null)} />
      )}

      <style>{`
        .dashboard-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 1.75rem;
          align-items: start;
        }
        @media (max-width: 820px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
