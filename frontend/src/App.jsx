import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import ProviderRedirect from './pages/ProviderRedirect';
import Dashboard from './pages/Dashboard';
import AuthModal from './components/AuthModal';

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [savedSearches, setSavedSearches] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login');
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const logout = useCallback(() => {
    setToken('');
    setUser(null);
    setFavorites([]);
    setSavedSearches([]);
    setRecentSearches([]);
    delete axios.defaults.headers.common['Authorization'];
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }, []);

  const fetchFavorites = useCallback(async (authToken) => {
    if (!authToken) return;
    try {
      const res = await axios.get('/api/users/favorites');
      setFavorites(res.data);
    } catch (err) {
      console.error('Error fetching favorites:', err);
    }
  }, []);

  const fetchSavedSearches = useCallback(async (authToken) => {
    if (!authToken) return;
    try {
      const res = await axios.get('/api/users/saved-searches');
      setSavedSearches(res.data);
    } catch (err) {
      console.error('Error fetching saved searches:', err);
    }
  }, []);

  const fetchRecentSearches = useCallback(async (authToken) => {
    if (!authToken) return;
    try {
      const res = await axios.get('/api/users/recent-searches');
      setRecentSearches(res.data);
    } catch (err) {
      console.error('Error fetching recent searches:', err);
    }
  }, []);

  useEffect(() => {
    let active = true;
    if (!token) {
      delete axios.defaults.headers.common['Authorization'];
      return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    localStorage.setItem('token', token);

    const loadProfile = async () => {
      try {
        const res = await axios.get('/api/auth/me');
        if (!active) return;
        setUser(res.data);
        localStorage.setItem('user', JSON.stringify(res.data));
        await Promise.all([
          fetchFavorites(token),
          fetchSavedSearches(token),
          fetchRecentSearches(token)
        ]);
      } catch (err) {
        console.error('Error fetching user profile:', err);
        if (active) logout();
      }
    };

    loadProfile();
    return () => {
      active = false;
    };
  }, [token, fetchFavorites, fetchSavedSearches, fetchRecentSearches, logout]);

  const login = (newToken, userData) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(userData));
    showToast(`Welcome, ${userData.name}!`, 'success');
  };

  const handleLogout = () => {
    logout();
    showToast('Signed out successfully.', 'info');
  };

  const toggleFavorite = async (optionId) => {
    if (!token) {
      setAuthModalTab('login');
      setIsAuthModalOpen(true);
      showToast('Sign in to bookmark travel options.', 'info');
      return false;
    }
    try {
      const res = await axios.post('/api/users/favorites', { optionId });
      await fetchFavorites(token);
      showToast(res.data?.message || 'Updated favorites.', 'success');
      return true;
    } catch (err) {
      console.error('Error toggling favorite:', err);
      showToast('Could not update favorites.', 'error');
      return false;
    }
  };

  const saveSearch = async (searchParams) => {
    if (!token) {
      setAuthModalTab('login');
      setIsAuthModalOpen(true);
      showToast('Sign in to save searches to your dashboard.', 'info');
      return false;
    }
    try {
      await axios.post('/api/users/saved-searches', searchParams);
      await fetchSavedSearches(token);
      showToast('Search saved to your dashboard.', 'success');
      return true;
    } catch (err) {
      console.error('Error saving search:', err);
      const msg = err.response?.data?.message || 'Could not save search.';
      showToast(msg, 'error');
      return false;
    }
  };

  const removeSavedSearch = async (id) => {
    try {
      await axios.delete(`/api/users/saved-searches/${id}`);
      await fetchSavedSearches(token);
      showToast('Removed saved search.', 'info');
    } catch (err) {
      console.error('Error deleting saved search:', err);
      showToast('Failed to remove saved search.', 'error');
    }
  };

  const addRecentSearch = async (searchParams) => {
    if (!token) return;
    try {
      await axios.post('/api/users/recent-searches', searchParams);
      await fetchRecentSearches(token);
    } catch (err) {
      console.error('Error adding to recent searches:', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        favorites,
        savedSearches,
        recentSearches,
        login,
        logout: handleLogout,
        toggleFavorite,
        saveSearch,
        removeSavedSearch,
        addRecentSearch,
        showToast,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalTab,
        setAuthModalTab
      }}
    >
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/redirect" element={<ProviderRedirect />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          <Footer />
          <AuthModal />

          {/* Toast Stack */}
          {toasts.length > 0 && (
            <div
              aria-live="polite"
              style={{
                position: 'fixed',
                bottom: '1.5rem',
                right: '1.5rem',
                zIndex: 10000,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                maxWidth: '360px',
                width: 'calc(100vw - 3rem)'
              }}
            >
              {toasts.map((toast) => {
                const accent =
                  toast.type === 'success'
                    ? 'var(--accent-emerald)'
                    : toast.type === 'error'
                    ? 'var(--accent-rose)'
                    : 'var(--primary-bright)';
                return (
                  <div
                    key={toast.id}
                    className="glass animate-fade-in-up"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      borderLeft: `3px solid ${accent}`,
                      background: 'rgba(15, 23, 42, 0.94)',
                      fontSize: '0.875rem',
                      fontWeight: 500
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      {toast.type === 'success' && <CheckCircle2 size={17} color={accent} />}
                      {toast.type === 'error' && <AlertCircle size={17} color={accent} />}
                      {toast.type === 'info' && <Info size={17} color={accent} />}
                      <span>{toast.message}</span>
                    </div>
                    <button
                      onClick={() => dismissToast(toast.id)}
                      aria-label="Dismiss notification"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex'
                      }}
                    >
                      <X size={15} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
