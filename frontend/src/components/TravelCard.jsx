import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Bus, Train, Plane, Car, Key, Star, Heart, Clock, ArrowRight, ShieldCheck, Sparkles, Zap } from 'lucide-react';

const TravelCard = ({ option, onViewDetails, passengers = 1, travelDate = '', isCheapest = false, isFastest = false }) => {
  const { favorites, toggleFavorite } = useContext(AuthContext);
  const navigate = useNavigate();

  const isFavorited = favorites.some((fav) => fav._id === option._id);

  const getModeIcon = () => {
    switch (option.mode) {
      case 'bus': return <Bus size={16} />;
      case 'train': return <Train size={16} />;
      case 'flight': return <Plane size={16} style={{ transform: 'rotate(45deg)' }} />;
      case 'cab': return <Car size={16} />;
      case 'car_rental': return <Key size={16} />;
      default: return <Bus size={16} />;
    }
  };

  const getModeLabel = () => {
    switch (option.mode) {
      case 'bus': return 'Bus';
      case 'train': return 'Train';
      case 'flight': return 'Flight';
      case 'cab': return 'Cab';
      case 'car_rental': return 'Car Rental';
      default: return option.mode;
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(option._id);
  };

  const handleBookClick = () => {
    navigate('/redirect', {
      state: {
        providerName: option.provider,
        bookingUrl: option.bookingUrl,
        mode: option.mode,
        price: option.price,
        source: option.source,
        destination: option.destination,
        date: travelDate,
        passengers
      }
    });
  };

  const details = option.details || {};
  const showTotalPassengers = passengers > 1 && option.mode !== 'cab' && option.mode !== 'car_rental';

  return (
    <div
      className="glass-card animate-fade-in-up"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.15rem',
        padding: '1.35rem 1.5rem',
        border: isCheapest ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid var(--border-glass)',
        borderRadius: 'var(--radius-md)'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <div
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border-glass)',
              padding: '0.32rem 0.65rem',
              borderRadius: '999px',
              fontSize: '0.72rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--text-secondary)',
              textTransform: 'uppercase'
            }}
          >
            {getModeIcon()}
            <span>{getModeLabel()}</span>
          </div>

          <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {option.mode === 'train' ? details.trainName || option.provider : option.provider}
          </span>

          {isCheapest && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.7rem',
                fontWeight: 700,
                background: 'rgba(16, 185, 129, 0.14)',
                color: 'var(--accent-emerald)',
                padding: '0.2rem 0.55rem',
                borderRadius: '999px',
                border: '1px solid rgba(16, 185, 129, 0.3)'
              }}
            >
              <Sparkles size={11} /> Best Price
            </span>
          )}

          {isFastest && !isCheapest && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.7rem',
                fontWeight: 700,
                background: 'rgba(6, 182, 212, 0.14)',
                color: 'var(--accent-cyan)',
                padding: '0.2rem 0.55rem',
                borderRadius: '999px',
                border: '1px solid rgba(6, 182, 212, 0.3)'
              }}
            >
              <Zap size={11} /> Fastest
            </span>
          )}

          {option.isLive && (
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                background: 'rgba(245, 158, 11, 0.14)',
                color: 'var(--accent-amber)',
                padding: '0.2rem 0.55rem',
                borderRadius: '999px',
                border: '1px solid rgba(245, 158, 11, 0.3)'
              }}
            >
              LIVE FARE
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              background: 'rgba(245, 158, 11, 0.12)',
              color: 'var(--accent-amber)',
              padding: '0.22rem 0.55rem',
              borderRadius: '6px',
              fontSize: '0.8rem',
              fontWeight: 700
            }}
          >
            <Star size={13} fill="var(--accent-amber)" />
            <span>{option.rating ? Number(option.rating).toFixed(1) : '4.0'}</span>
          </div>

          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-label={isFavorited ? 'Remove from favorites' : 'Save to favorites'}
            title={isFavorited ? 'Remove from favorites' : 'Save to favorites'}
            style={{
              background: isFavorited ? 'rgba(244, 63, 94, 0.12)' : 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-glass)',
              borderRadius: '8px',
              padding: '0.35rem',
              cursor: 'pointer',
              color: isFavorited ? 'var(--accent-rose)' : 'var(--text-muted)',
              transition: 'var(--transition-fast)',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Heart size={18} fill={isFavorited ? 'var(--accent-rose)' : 'transparent'} />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="card-grid">
        {/* Schedule */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{option.departureTime}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{option.source}</div>
          </div>

          <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '85px' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Clock size={12} /> {option.duration}
            </span>
            <div
              style={{
                width: '100%',
                height: '2px',
                background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                opacity: 0.45,
                margin: '0.35rem 0',
                position: 'relative',
                borderRadius: '2px'
              }}
            />
            {option.mode === 'flight' && (
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: details.stops === 0 ? 'var(--accent-emerald)' : 'var(--accent-amber)' }}>
                {details.stops === 0 ? 'Non-stop' : `${details.stops} Stop`}
              </span>
            )}
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{option.arrivalTime}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{option.destination}</div>
          </div>
        </div>

        {/* Mode-Specific Summary */}
        <div className="card-specific-details">
          {option.mode === 'bus' && (
            <>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{details.busType || 'Intercity Coach'}</span>
              <span>{details.ac ? 'Air Conditioned (AC)' : 'Non-AC'} • {details.sleeper ? 'Sleeper' : 'Seater'}</span>
            </>
          )}
          {option.mode === 'train' && (
            <>
              <span style={{ fontWeight: 600, color: 'var(--primary-bright)' }}>Train #{details.trainNumber}</span>
              <span>Classes: {details.classOptions?.join(', ') || 'SL, 3A'}</span>
            </>
          )}
          {option.mode === 'flight' && (
            <>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{details.airline} • {details.flightNumber}</span>
              <span>Cabin: {details.baggageCabin || '7 Kgs'} • Check-in: {details.baggageCheckin || '15 Kgs'}</span>
            </>
          )}
          {option.mode === 'cab' && (
            <>
              <span style={{ fontWeight: 600, color: 'var(--accent-amber)' }}>{details.vehicleCategory} Class</span>
              <span>{details.carModel} • {details.includedKm} km incl.</span>
            </>
          )}
          {option.mode === 'car_rental' && (
            <>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{details.carModel}</span>
              <span>{details.transmission} • {details.seatingCapacity} Seats</span>
            </>
          )}
        </div>

        {/* Pricing */}
        <div className="card-pricing">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'var(--font-heading)', lineHeight: 1.1 }}>
              ₹{Number(option.price).toLocaleString()}
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {option.mode === 'car_rental' ? 'per day lease' : option.mode === 'cab' ? 'estimated fare' : 'per passenger'}
            </span>
            {showTotalPassengers && (
              <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 600, marginTop: '0.15rem' }}>
                Total ({passengers}): ₹{(Number(option.price) * passengers).toLocaleString()}
              </span>
            )}
          </div>

          {option.seatsAvailable > 0 && option.mode !== 'cab' && option.mode !== 'car_rental' && (
            <span style={{ fontSize: '0.74rem', color: option.seatsAvailable <= 5 ? 'var(--accent-rose)' : 'var(--text-secondary)', fontWeight: 600 }}>
              {option.seatsAvailable} seats left
            </span>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="card-footer-flex">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <ShieldCheck size={14} color="var(--accent-emerald)" />
          <span>Verified Operator Redirect</span>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem' }} className="card-action-btns">
          <button
            type="button"
            onClick={() => onViewDetails(option)}
            className="btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
          >
            View Details
          </button>

          <button
            type="button"
            onClick={handleBookClick}
            className="btn-premium"
            style={{ padding: '0.5rem 1.15rem', fontSize: '0.82rem' }}
          >
            <span>Book on {option.provider}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <style>{`
        .card-grid {
          display: grid;
          grid-template-columns: 2fr 1.25fr 1fr;
          align-items: center;
          gap: 1.25rem;
          padding: 0.25rem 0;
        }
        .card-specific-details {
          font-size: 0.8rem;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 0.2rem;
          border-left: 1px solid rgba(255,255,255,0.06);
          padding-left: 1.15rem;
        }
        .card-pricing {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: center;
          gap: 0.25rem;
          border-left: 1px solid rgba(255,255,255,0.06);
          padding-left: 1.15rem;
        }
        .card-footer-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255,255,255,0.06);
          padding-top: 0.9rem;
        }
        @media (max-width: 768px) {
          .card-grid {
            grid-template-columns: 1fr;
            gap: 0.9rem;
          }
          .card-specific-details, .card-pricing {
            border-left: none;
            padding-left: 0;
            align-items: flex-start;
          }
          .card-pricing {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            width: 100%;
          }
          .card-pricing > div {
            align-items: flex-start !important;
          }
          .card-footer-flex {
            flex-direction: column;
            gap: 0.8rem;
            align-items: stretch;
          }
          .card-action-btns {
            width: 100%;
          }
          .card-action-btns button {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default TravelCard;
