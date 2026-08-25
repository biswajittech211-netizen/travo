import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { Compass, User, LogOut, Heart, Menu, X, Landmark } from 'lucide-react';

const Navbar = () => {
  const { user, logout, setIsAuthModalOpen, setAuthModalTab } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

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

  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid var(--border-glass)'
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 4px 10px rgba(59, 130, 246, 0.4)'
        }}>
          <Compass className="spin-slow" size={24} color="white" />
        </div>
        <span className="gradient-text" style={{
          fontSize: '1.8rem',
          fontWeight: 800,
          fontFamily: 'var(--font-heading)',
          letterSpacing: '-1px'
        }}>TRAVO</span>
      </Link>

      {/* Desktop Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
        <Link to="/" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-primary)', transition: 'color 0.2s' }} className="nav-hover-link">Home</Link>
        
        {user ? (
          <>
            <Link to="/dashboard" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.95rem',
              fontWeight: 500
            }} className="nav-hover-link">
              <Heart size={16} color="var(--accent-rose)" />
              Dashboard
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(255,255,255,0.05)',
                padding: '0.4rem 1rem',
                borderRadius: '20px',
                border: '1px solid var(--border-glass)'
              }}>
                <User size={14} color="var(--primary)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</span>
              </div>
              <button 
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--accent-rose)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-secondary" onClick={() => handleAuthClick('login')} style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
              Login
            </button>
            <button className="btn-premium" onClick={() => handleAuthClick('register')} style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
              Register
            </button>
          </div>
        )}
      </div>

      {/* Mobile Toggle */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          color: 'var(--text-primary)',
          cursor: 'pointer'
        }}
        className="mobile-toggle"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="glass" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          padding: '1.5rem',
          gap: '1rem',
          borderBottom: '1px solid var(--border-glass)',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          zIndex: 999
        }}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Heart size={16} color="var(--accent-rose)" /> Dashboard
              </Link>
              <div style={{ padding: '0.5rem 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Logged in as <strong>{user.name}</strong>
              </div>
              <button className="btn-secondary" onClick={handleLogout} style={{ width: '100%', justifyContent: 'center' }}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button className="btn-secondary" onClick={() => handleAuthClick('login')} style={{ width: '100%', justifyContent: 'center' }}>
                Login
              </button>
              <button className="btn-premium" onClick={() => handleAuthClick('register')} style={{ width: '100%', justifyContent: 'center' }}>
                Register
              </button>
            </div>
          )}
        </div>
      )}

      {/* Responsive styles inject inline to avoid missing CSS selectors */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
        .nav-hover-link:hover {
          color: var(--primary) !important;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
