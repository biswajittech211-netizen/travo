import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShieldCheck, ArrowRight } from 'lucide-react';

const CLASS_NAMES = {
  SL: 'Sleeper Class',
  '3A': 'AC 3 Tier',
  '2A': 'AC 2 Tier',
  '1A': 'AC 1st Class',
  CC: 'AC Chair Car',
  EC: 'Executive Chair Car'
};

const TravelDetails = ({ option, onClose, travelDate = '', passengers = 1 }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!option) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [option, onClose]);

  if (!option) return null;

  const details = option.details || {};
  const fareEntries = details.fares && typeof details.fares === 'object' ? Object.entries(details.fares) : [];

  const handleBookNow = () => {
    onClose();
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

  const renderModeSpecificInfo = () => {
    switch (option.mode) {
      case 'bus':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--accent-cyan)', fontSize: '0.98rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>
              Bus Amenities & Details
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', fontSize: '0.85rem' }}>
              <div><strong>Operator:</strong> {option.provider}</div>
              <div><strong>Bus Type:</strong> {details.busType || 'Coach'}</div>
              <div><strong>A/C Status:</strong> {details.ac ? 'Air Conditioned' : 'Non-A/C'}</div>
              <div><strong>Seating:</strong> {details.sleeper ? 'Sleeper Coach' : 'Seater'}</div>
              <div><strong>Seats Left:</strong> {option.seatsAvailable} available</div>
              <div><strong>Rating:</strong> {option.rating} / 5.0</div>
            </div>
            <div style={{ background: 'rgba(6, 182, 212, 0.07)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <strong>Note:</strong> Scheduled rest stops are included on intercity routes. Amenities like blankets and water vary by operator.
            </div>
          </div>
        );

      case 'train':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--primary-bright)', fontSize: '0.98rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>
              Train Fare Matrix & Classes
            </h4>
            <div style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <div><strong>Train:</strong> {details.trainName} (#{details.trainNumber})</div>
              <div><strong>Available Classes:</strong> {details.classOptions?.join(', ')}</div>
            </div>
            {fareEntries.length > 0 && (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', marginTop: '0.25rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-glass)', textAlign: 'left', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '0.45rem 0.4rem' }}>Code</th>
                    <th style={{ padding: '0.45rem 0.4rem' }}>Class</th>
                    <th style={{ padding: '0.45rem 0.4rem', textAlign: 'right' }}>Estimated Fare</th>
                  </tr>
                </thead>
                <tbody>
                  {fareEntries.map(([cls, fare]) => (
                    <tr key={cls} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '0.45rem 0.4rem', fontWeight: 700, color: 'var(--primary-bright)' }}>{cls}</td>
                      <td style={{ padding: '0.45rem 0.4rem' }}>{CLASS_NAMES[cls] || cls}</td>
                      <td style={{ padding: '0.45rem 0.4rem', textAlign: 'right', fontWeight: 700, color: 'var(--accent-emerald)' }}>
                        ₹{Number(fare).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <div style={{ background: 'rgba(59, 130, 246, 0.07)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <strong>Railway Booking:</strong> Reservations are completed on IRCTC using your official IRCTC account.
            </div>
          </div>
        );

      case 'flight':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--secondary)', fontSize: '0.98rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>
              Flight Baggage & Airline Info
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', fontSize: '0.85rem' }}>
              <div><strong>Airline:</strong> {details.airline}</div>
              <div><strong>Flight No:</strong> {details.flightNumber}</div>
              <div><strong>Stops:</strong> {details.stops === 0 ? 'Non-Stop Direct' : `${details.stops} Layover`}</div>
              <div><strong>Cabin Bag:</strong> {details.baggageCabin || '7 Kgs'}</div>
              <div><strong>Check-in Bag:</strong> {details.baggageCheckin || '15 Kgs'}</div>
              <div><strong>In-Flight Meals:</strong> Paid onboard</div>
            </div>
            <div style={{ background: 'rgba(139, 92, 246, 0.07)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <strong>Baggage Policy:</strong> Extra check-in weight is subject to airline counter charges.
            </div>
          </div>
        );

      case 'cab':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--accent-amber)', fontSize: '0.98rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>
              Cab Package Details
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', fontSize: '0.85rem' }}>
              <div><strong>Category:</strong> {details.vehicleCategory}</div>
              <div><strong>Car Model:</strong> {details.carModel}</div>
              <div><strong>Included Distance:</strong> {details.includedKm} Km</div>
              <div><strong>Fuel Type:</strong> {details.fuelType}</div>
              <div><strong>Driver Allowance:</strong> Included</div>
              <div><strong>Tolls & Taxes:</strong> As actuals</div>
            </div>
            <div style={{ background: 'rgba(245, 158, 11, 0.07)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <strong>Outstation Rules:</strong> Additional kilometers beyond the included package are billed at standard operator rates.
            </div>
          </div>
        );

      case 'car_rental':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--accent-rose)', fontSize: '0.98rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>
              Self-Drive Rental Guidelines
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', fontSize: '0.85rem' }}>
              <div><strong>Vehicle:</strong> {details.carModel}</div>
              <div><strong>Transmission:</strong> {details.transmission}</div>
              <div><strong>Capacity:</strong> {details.seatingCapacity} seats</div>
              <div><strong>Deposit:</strong> ₹{details.deposit} (Refundable)</div>
              <div><strong>Pickup:</strong> Hub Pickup</div>
              <div><strong>Fuel Policy:</strong> Full to Full</div>
            </div>
            <div style={{ background: 'rgba(244, 63, 94, 0.07)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <strong>Documents Required:</strong> Valid Driving License and government ID at pickup. Refundable deposit settles within 3–5 business days.
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      onClick={onClose}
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
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-glass-strong)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.65)',
          background: 'rgba(15, 23, 42, 0.96)'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '1.35rem 1.5rem',
            borderBottom: '1px solid var(--border-glass)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.02)'
          }}
        >
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Option Breakdown
            </span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)', margin: 0 }}>
              {option.provider} — {option.mode.toUpperCase().replace('_', ' ')}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details modal"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: 'none',
              color: 'var(--text-secondary)',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={17} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Route Summary */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(255,255,255,0.03)',
              padding: '1rem',
              borderRadius: '12px',
              border: '1px solid var(--border-glass)',
              gap: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>From</span>
              <strong style={{ fontSize: '1.05rem' }}>{option.source}</strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Departs: {option.departureTime}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Duration</span>
              <strong style={{ fontSize: '0.9rem', color: 'var(--primary-bright)' }}>{option.duration}</strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textAlign: 'right' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>To</span>
              <strong style={{ fontSize: '1.05rem' }}>{option.destination}</strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Arrives: {option.arrivalTime}</span>
            </div>
          </div>

          {renderModeSpecificInfo()}

          {/* Footer CTA */}
          <div
            style={{
              borderTop: '1px solid var(--border-glass)',
              paddingTop: '1.15rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Estimated Price</span>
              <div style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'var(--font-heading)' }}>
                ₹{Number(option.price).toLocaleString()}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                <ShieldCheck size={13} color="var(--accent-emerald)" />
                <span>Direct provider redirect</span>
              </div>
            </div>

            <button type="button" onClick={handleBookNow} className="btn-premium" style={{ padding: '0.75rem 1.35rem', fontSize: '0.9rem' }}>
              <span>Book on {option.provider}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelDetails;
