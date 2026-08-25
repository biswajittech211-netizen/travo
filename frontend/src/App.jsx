import React, { createContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import ProviderRedirect from './pages/ProviderRedirect';
import Dashboard from './pages/Dashboard';
import AuthModal from './components/AuthModal';

export const AuthContext = createContext();

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [savedSearches, setSavedSearches] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login');

  // Configure axios defaults
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('token', token);
      fetchUserProfile();
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
      setFavorites([]);
      setSavedSearches([]);
      setRecentSearches([]);
    }
  }, [token]);

  const fetchUserProfile = async () => {
    try {
      const res = await axios.get('/api/auth/me');
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
      // Fetch associated list data
      fetchFavorites();
      fetchSavedSearches();
      fetchRecentSearches();
    } catch (err) {
      console.error('Error fetching user profile:', err);
      logout();
    }
  };

  const login = (newToken, userData) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const fetchFavorites = async () => {
    if (!token) return;
    try {
      const res = await axios.get('/api/users/favorites');
      setFavorites(res.data);
    } catch (err) {
      console.error('Error fetching favorites:', err);
    }
  };

  const toggleFavorite = async (optionId) => {
    if (!token) {
      setAuthModalTab('login');
      setIsAuthModalOpen(true);
      return false;
    }
    try {
      const res = await axios.post('/api/users/favorites', { optionId });
      // Reload favorites list
      fetchFavorites();
      return true;
    } catch (err) {
      console.error('Error toggling favorite:', err);
      return false;
    }
  };

  const fetchSavedSearches = async () => {
    if (!token) return;
    try {
      const res = await axios.get('/api/users/saved-searches');
      setSavedSearches(res.data);
    } catch (err) {
      console.error('Error fetching saved searches:', err);
    }
  };

  const saveSearch = async (searchParams) => {
    if (!token) {
      setAuthModalTab('login');
      setIsAuthModalOpen(true);
      return false;
    }
    try {
      await axios.post('/api/users/saved-searches', searchParams);
      fetchSavedSearches();
      return true;
    } catch (err) {
      console.error('Error saving search:', err);
      return false;
    }
  };

  const removeSavedSearch = async (id) => {
    try {
      await axios.delete(`/api/users/saved-searches/${id}`);
      fetchSavedSearches();
    } catch (err) {
      console.error('Error deleting saved search:', err);
    }
  };

  const fetchRecentSearches = async () => {
    if (!token) return;
    try {
      const res = await axios.get('/api/users/recent-searches');
      setRecentSearches(res.data);
    } catch (err) {
      console.error('Error fetching recent searches:', err);
    }
  };

  const addRecentSearch = async (searchParams) => {
    if (!token) return;
    try {
      await axios.post('/api/users/recent-searches', searchParams);
      fetchRecentSearches();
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
        logout,
        toggleFavorite,
        saveSearch,
        removeSavedSearch,
        addRecentSearch,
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
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
