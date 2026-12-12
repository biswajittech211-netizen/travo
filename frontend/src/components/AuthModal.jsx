import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { X, Mail, Lock, User, AlertCircle } from 'lucide-react';

const AuthModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, authModalTab, setAuthModalTab, login } = useContext(AuthContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setIsAuthModalOpen(false);
    setError('');
    setName('');
    setEmail('');
    setPassword('');
  };

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsAuthModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAuthModalOpen, setIsAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (authModalTab === 'login') {
        const res = await axios.post('/api/auth/login', { email, password });
        login(res.data.token, res.data.user);
        handleClose();
      } else {
        const res = await axios.post('/api/auth/register', { name, email, password });
        login(res.data.token, res.data.user);
        handleClose();
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleTab = (tab) => {
    setAuthModalTab(tab);
    setError('');
  };

  return (
    <div
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(5, 8, 15, 0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        padding: '1rem'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass animate-fade-in-up"
        style={{
          width: '100%',
          maxWidth: '440px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-glass-strong)',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.65)',
          position: 'relative',
          background: 'rgba(15, 23, 42, 0.94)'
        }}
      >
        <button
          onClick={handleClose}
          aria-label="Close authentication modal"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'rgba(255,255,255,0.06)',
            border: 'none',
            color: 'var(--text-secondary)',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            transition: 'var(--transition-fast)',
            zIndex: 2
          }}
        >
          <X size={17} />
        </button>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-glass)' }}>
          <button
            type="button"
            onClick={() => toggleTab('login')}
            style={{
              flex: 1,
              padding: '1.25rem',
              background: authModalTab === 'login' ? 'rgba(59, 130, 246, 0.08)' : 'transparent',
              border: 'none',
              borderBottom: authModalTab === 'login' ? '2px solid var(--primary)' : '2px solid transparent',
              color: authModalTab === 'login' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => toggleTab('register')}
            style={{
              flex: 1,
              padding: '1.25rem',
              background: authModalTab === 'register' ? 'rgba(59, 130, 246, 0.08)' : 'transparent',
              border: 'none',
              borderBottom: authModalTab === 'register' ? '2px solid var(--primary)' : '2px solid transparent',
              color: authModalTab === 'register' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.85rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
              {authModalTab === 'login' ? 'Welcome back to Travo' : 'Create your Travo account'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', marginTop: '0.25rem' }}>
              {authModalTab === 'login' ? 'Access saved searches and bookmarked routes.' : 'Save searches and bookmark fares across devices.'}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                background: 'rgba(244, 63, 94, 0.12)',
                border: '1px solid rgba(244, 63, 94, 0.25)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#fda4af',
                fontSize: '0.85rem'
              }}
            >
              <AlertCircle size={16} color="var(--accent-rose)" />
              <span>{error}</span>
            </div>
          )}

          {authModalTab === 'register' && (
            <div className="form-input-container">
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={{ paddingLeft: '2.45rem' }}
                />
              </div>
            </div>
          )}

          <div className="form-input-container">
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ paddingLeft: '2.45rem' }}
              />
            </div>
          </div>

          <div className="form-input-container">
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ paddingLeft: '2.45rem' }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-premium"
            disabled={loading}
            style={{ width: '100%', padding: '0.85rem', fontSize: '0.95rem', marginTop: '0.3rem' }}
          >
            {loading ? 'Please wait...' : authModalTab === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
