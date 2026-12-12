import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Compass, User, LogOut, Heart, Menu, X, Home as HomeIcon } from 'lucide-react';

const Navbar = () => {
  const { user, favorites, logout, setIsAuthModalOpen, setAuthModalTab } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleAuthClick = (tab) => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isHome = location.pathname === '/';
  const isDashboard = location.pathname === '/dashboard';

  return (
    <nav
      className="glass"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        padding: '0.85rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border-glass)',
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none'
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)'
          }}
        >
          <Compass className="spin-slow" size={22} color="white" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span
            className="gradient-text"
            style={{
              fontSize: '1.6rem',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-0.8px'
            }}
          >
            TRAVO
          </span>
          <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Fare Compare
          </span>
        </div>
      </Link>

      {/* Desktop Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }} className="desktop-nav">
        <Link
          to="/"
          className="nav-hover-link"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            padding: '0.45rem 0.85rem',
            borderRadius: 'var(--radius-sm)',
            background: isHome ? 'rgba(59, 130, 246, 0.14)' : 'transparent',
            color: isHome ? 'var(--primary-bright)' : 'var(--text-secondary)',
            transition: 'var(--transition-fast)'
          }}
        >
          <HomeIcon size={15} />
          <span>Explore</span>
        </Link>

        {user ? (
          <>
            <Link
              to="/dashboard"
              className="nav-hover-link"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                padding: '0.45rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                background: isDashboard ? 'rgba(244, 63, 94, 0.14)' : 'transparent',
                color: isDashboard ? '#fb7185' : 'var(--text-secondary)',
                transition: 'var(--transition-fast)'
              }}
            >
              <Heart size={15} color="var(--accent-rose)" />
              <span>Dashboard</span>
              {favorites.length > 0 && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    background: 'rgba(244, 63, 94, 0.2)',
                    color: '#fda4af',
                    padding: '0.05rem 0.45rem',
                    borderRadius: '999px'
                  }}
                >
                  {favorites.length}
                </span>
              )}
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '0.5rem', borderLeft: '1px solid var(--border-glass)' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: 'rgba(255,255,255,0.05)',
                  padding: '0.38rem 0.9rem',
                  borderRadius: '999px',
                  border: '1px solid var(--border-glass)'
                }}
              >
                <User size={14} color="var(--primary-bright)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="logout-btn"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.45rem 0.8rem',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  transition: 'var(--transition-fast)'
                }}
              >
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              className="btn-secondary"
              onClick={() => handleAuthClick('login')}
              style={{ padding: '0.5rem 1.1rem', fontSize: '0.88rem' }}
            >
              Sign In
            </button>
            <button
              className="btn-premium"
              onClick={() => handleAuthClick('register')}
              style={{ padding: '0.5rem 1.15rem', fontSize: '0.88rem' }}
            >
              Get Started
            </button>
          </div>
        )}
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle navigation menu"
        style={{
          display: 'none',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid var(--border-glass)',
          borderRadius: '8px',
          padding: '0.4rem',
          color: 'var(--text-primary)',
          cursor: 'pointer'
        }}
        className="mobile-toggle"
      >
        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className="glass"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            padding: '1.25rem',
            gap: '0.85rem',
            borderBottom: '1px solid var(--border-glass)',
            background: 'rgba(11, 15, 25, 0.96)',
            boxShadow: '0 14px 32px rgba(0,0,0,0.6)',
            zIndex: 999
          }}
        >
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)', fontWeight: 600 }}>
            Explore Routes
          </Link>
          {user ? (
            <>
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}
              >
                <Heart size={16} color="var(--accent-rose)" /> Dashboard ({favorites.length})
              </Link>
              <div style={{ padding: '0.25rem 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Signed in as <strong>{user.name}</strong>
              </div>
              <button className="btn-secondary" onClick={handleLogout} style={{ width: '100%' }}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <button className="btn-secondary" onClick={() => handleAuthClick('login')} style={{ width: '100%' }}>
                Sign In
              </button>
              <button className="btn-premium" onClick={() => handleAuthClick('register')} style={{ width: '100%' }}>
                Get Started
              </button>
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
        .nav-hover-link:hover {
          color: var(--text-primary) !important;
          background: rgba(255, 255, 255, 0.06) !important;
        }
        .logout-btn:hover {
          color: var(--accent-rose) !important;
          border-color: rgba(244, 63, 94, 0.35) !important;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
