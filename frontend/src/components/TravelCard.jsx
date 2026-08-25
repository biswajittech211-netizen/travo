import React, { useContext } from 'react';
import { AuthContext } from '../App';
import { useNavigate } from 'react-router-dom';
import { Bus, Train, Plane, Car, Key, Star, Heart, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

const TravelCard = ({ option, onViewDetails }) => {
  const { favorites, toggleFavorite } = useContext(AuthContext);
  const navigate = useNavigate();

  const isFavorited = favorites.some(fav => fav._id === option._id);

  const getModeIcon = () => {
    switch (option.mode) {
      case 'bus': return <Bus size={18} />;
      case 'train': return <Train size={18} />;
      case 'flight': return <Plane size={18} style={{ transform: 'rotate(45deg)' }} />;
      case 'cab': return <Car size={18} />;
      case 'car_rental': return <Key size={18} />;
      default: return <Bus size={18} />;
    }
  };

  const getModeLabel = () => {
    switch (option.mode) {
      case 'bus': return 'Bus Service';
      case 'train': return 'Railway Express';
      case 'flight': return 'Airlines Flight';
      case 'cab': return 'Cab Taxi';
      case 'car_rental': return 'Car Rental';
      default: return option.mode;
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(option._id);
  };

  const handleBookClick = () => {
    // Redirects to ProviderRedirect route with state parameters
    navigate('/redirect', {
      state: {
        providerName: option.provider,
        bookingUrl: option.bookingUrl,
        mode: option.mode,
        price: option.price,
        source: option.source,
        destination: option.destination
      }
    });
  };

  return (
    <div className="glass-card animate-fade-in-up" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
      padding: '1.5rem',
      border: '1px solid var(--border-glass)',
      borderRadius: 'var(--radius-md)'
    }}>
      {/* Header: Mode, Provider, Rating, Favorite */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border-glass)',
            padding: '0.4rem 0.6rem',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-secondary)'
          }}>
            {getModeIcon()}
            <span style={{ textTransform: 'uppercase' }}>{getModeLabel()}</span>
          </div>

          <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {option.mode === 'train' ? option.details.trainName : option.provider}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: 'var(--accent-amber)', fontSize: '0.85rem', fontWeight: 600 }}>
            <Star size={14} fill="var(--accent-amber)" />
            <span>{option.rating?.toFixed(1) || '4.0'}</span>
          </div>

          {/* Favorite */}
          <button 
            onClick={handleFavoriteClick}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: isFavorited ? 'var(--accent-rose)' : 'var(--text-muted)',
              transition: 'var(--transition-fast)',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Heart size={20} fill={isFavorited ? 'var(--accent-rose)' : 'transparent'} />
          </button>
        </div>
      </div>

      {/* Main Grid: Details / Route timetable / pricing */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1.5fr',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '0.5rem 0'
      }} className="card-grid">
        
        {/* Schedule */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div>
            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>{option.departureTime}</h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{option.source}</span>
          </div>
          
          <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              <Clock size={12} /> {option.duration}
            </span>
            <div style={{
              width: '100%',
              height: '1px',
              background: 'linear-gradient(to right, transparent, var(--text-muted), transparent)',
              margin: '0.3rem 0',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--primary)',
                top: '-2px',
                right: '15%'
              }} />
            </div>
            {option.mode === 'flight' && (
              <span style={{ fontSize: '0.7rem', color: option.details.stops === 0 ? 'var(--accent-emerald)' : 'var(--accent-amber)' }}>
                {option.details.stops === 0 ? 'Non-stop' : `${option.details.stops} Stop`}
              </span>
            )}
          </div>
          
          <div>
            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>{option.arrivalTime}</h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{option.destination}</span>
          </div>
        </div>

        {/* Dynamic Mode-Specific Summary */}
        <div style={{
          fontSize: '0.8rem',
          color: 'var(--text-secondary)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          borderLeft: '1px solid rgba(255,255,255,0.05)',
          paddingLeft: '1.25rem'
        }} className="card-specific-details">
          {option.mode === 'bus' && (
            <>
              <span style={{ fontWeight: 600 }}>{option.details.busType || 'Volvo Multi-Axle'}</span>
              <span>{option.details.ac ? 'AC Sleeper' : 'Non-AC Deluxe'}</span>
            </>
          )}
          {option.mode === 'train' && (
            <>
              <span style={{ fontWeight: 600, color: 'var(--primary)' }}>#{option.details.trainNumber}</span>
              <span>Classes: {option.details.classOptions?.join(', ')}</span>
            </>
          )}
          {option.mode === 'flight' && (
            <>
              <span style={{ fontWeight: 600 }}>{option.details.airline}</span>
              <span>Cabin Bag: {option.details.baggageCabin || '7 Kgs'}</span>
            </>
          )}
          {option.mode === 'cab' && (
            <>
              <span style={{ fontWeight: 600, color: 'var(--accent-amber)' }}>{option.details.vehicleCategory} Class</span>
              <span>Model: {option.details.carModel}</span>
            </>
          )}
          {option.mode === 'car_rental' && (
            <>
              <span style={{ fontWeight: 600 }}>{option.details.carModel}</span>
              <span>{option.details.transmission} • {option.details.seatingCapacity} Seats</span>
            </>
          )}
        </div>

        {/* Pricing / Booking actions */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: '0.25rem',
          borderLeft: '1px solid rgba(255,255,255,0.05)',
          paddingLeft: '1.25rem'
        }} className="card-pricing">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'var(--font-heading)' }}>
              ₹{option.price}
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              {option.mode === 'car_rental' ? 'per day lease' : option.mode === 'cab' ? 'estimated fare' : 'per passenger'}
            </span>
          </div>
          
          {option.seatsAvailable > 0 && option.mode !== 'cab' && option.mode !== 'car_rental' && (
            <span style={{ fontSize: '0.75rem', color: option.seatsAvailable <= 5 ? 'var(--accent-rose)' : 'var(--text-secondary)', fontWeight: 600 }}>
              {option.seatsAvailable} seats left!
            </span>
          )}
        </div>

      </div>

      {/* Footer Details/Book Redirect Buttons */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '1rem',
        marginTop: '0.25rem'
      }} className="card-footer-flex">
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <ShieldCheck size={14} color="var(--accent-emerald)" />
          <span>Fare Compare Verified</span>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            onClick={() => onViewDetails(option)} 
            className="btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
          >
            View Details
          </button>
          
          <button 
            onClick={handleBookClick} 
            className="btn-premium"
            style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}
          >
            <span>Book / Visit Provider</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .card-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .card-specific-details, .card-pricing {
            border-left: none !important;
            padding-left: 0 !important;
            align-items: flex-start !important;
          }
          .card-pricing {
            flex-direction: row !important;
            justify-content: space-between !important;
            align-items: center !important;
            width: 100% !important;
          }
          .card-footer-flex {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start !important;
          }
          .card-footer-flex div {
            width: 100%;
            justify-content: flex-end;
          }
        }
      `}</style>
    </div>
  );
};

export default TravelCard;
