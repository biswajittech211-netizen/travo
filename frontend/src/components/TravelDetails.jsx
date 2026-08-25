import React from 'react';
import { X, ShieldCheck, Info, Calendar, MapPin, DollarSign, BaggageClaim, Fuel, Star } from 'lucide-react';

const TravelDetails = ({ option, onClose }) => {
  if (!option) return null;

  const renderModeSpecificInfo = () => {
    switch (option.mode) {
      case 'bus':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--accent-cyan)', fontSize: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>Bus Amenities & Details</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div>• <strong>Operator:</strong> {option.provider}</div>
              <div>• <strong>Bus Type:</strong> {option.details.busType}</div>
              <div>• <strong>A/C Status:</strong> {option.details.ac ? 'Air Conditioned (A/C)' : 'Non A/C'}</div>
              <div>• <strong>Sleeper Type:</strong> {option.details.sleeper ? 'Sleeper Coach' : 'Seater'}</div>
              <div>• <strong>Seats Left:</strong> {option.seatsAvailable} seats available</div>
              <div>• <strong>Rating:</strong> {option.rating} / 5.0</div>
            </div>
            <div style={{
              background: 'rgba(6, 182, 212, 0.05)',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              marginTop: '0.5rem'
            }}>
              <strong>Note:</strong> Rest stops will be provided during night journeys. Blankets and bottled water are generally included in Volvo sleeper buses.
            </div>
          </div>
        );

      case 'train':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--primary)', fontSize: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>Train Fare Matrix & Classes</h4>
            <div style={{ fontSize: '0.85rem' }}>
              <div>• <strong>Train Name:</strong> {option.details.trainName} ({option.details.trainNumber})</div>
              <div>• <strong>Available Classes:</strong> {option.details.classOptions?.join(', ')}</div>
            </div>
            {option.details.fares && (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-glass)', textAlign: 'left' }}>
                    <th style={{ padding: '0.4rem' }}>Class</th>
                    <th style={{ padding: '0.4rem' }}>Class Name</th>
                    <th style={{ padding: '0.4rem', textAlign: 'right' }}>Estimated Fare</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(option.details.fares).map(([cls, fare]) => (
                    <tr key={cls} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <td style={{ padding: '0.4rem', fontWeight: 700, color: 'var(--primary)' }}>{cls}</td>
                      <td style={{ padding: '0.4rem' }}>
                        {cls === 'SL' && 'Sleeper Class'}
                        {cls === '3A' && 'AC 3 Tier'}
                        {cls === '2A' && 'AC 2 Tier'}
                        {cls === '1A' && 'AC 1st Class'}
                        {cls === 'CC' && 'AC Chair Car'}
                        {cls === 'EC' && 'Executive Chair Car'}
                      </td>
                      <td style={{ padding: '0.4rem', textAlign: 'right', fontWeight: 700, color: 'var(--accent-emerald)' }}>₹{fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <div style={{
              background: 'rgba(59, 130, 246, 0.05)',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              marginTop: '0.5rem'
            }}>
              <strong>Railway Booking:</strong> Booking is subject to Indian Railways guidelines. Make sure you possess a valid IRCTC credential to proceed on their platform.
            </div>
          </div>
        );

      case 'flight':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--secondary)', fontSize: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>Flight Baggage & Airline Info</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div>• <strong>Airline:</strong> {option.details.airline}</div>
              <div>• <strong>Flight No:</strong> {option.details.flightNumber}</div>
              <div>• <strong>Stops:</strong> {option.details.stops === 0 ? 'Non-Stop Direct' : `${option.details.stops} Layover`}</div>
              <div>• <strong>Cabin Bag Limit:</strong> {option.details.baggageCabin || '7 Kgs'}</div>
              <div>• <strong>Check-in Bag Limit:</strong> {option.details.baggageCheckin || '15 Kgs'}</div>
              <div>• <strong>Food/Catering:</strong> Paid options onboard</div>
            </div>
            <div style={{
              background: 'rgba(139, 92, 246, 0.05)',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              marginTop: '0.5rem'
            }}>
              <strong>Baggage policy:</strong> Excess baggage charge may apply based on airline rules at the counter. Carry-on bags must comply with cabin size limitations.
            </div>
          </div>
        );

      case 'cab':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--accent-amber)', fontSize: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>Cab Package Details</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div>• <strong>Category:</strong> {option.details.vehicleCategory}</div>
              <div>• <strong>Car Model:</strong> {option.details.carModel}</div>
              <div>• <strong>Included Kilometers:</strong> {option.details.includedKm} Km</div>
              <div>• <strong>Fuel Type:</strong> {option.details.fuelType}</div>
              <div>• <strong>Driver Charges:</strong> Included in price</div>
              <div>• <strong>Toll & State Tax:</strong> Extra as actuals</div>
            </div>
            <div style={{
              background: 'rgba(245, 158, 11, 0.05)',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              marginTop: '0.5rem'
            }}>
              <strong>Outstation rules:</strong> Fare includes driver allowance. Any driving beyond the included km limit will be charged per km based on operator rates.
            </div>
          </div>
        );

      case 'car_rental':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ color: 'var(--accent-rose)', fontSize: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem' }}>Self-Drive Rental Guidelines</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div>• <strong>Vehicle Model:</strong> {option.details.carModel}</div>
              <div>• <strong>Transmission:</strong> {option.details.transmission}</div>
              <div>• <strong>Seating Capacity:</strong> {option.details.seatingCapacity} seats</div>
              <div>• <strong>Security Deposit:</strong> ₹{option.details.deposit} (Refundable)</div>
              <div>• <strong>Delivery Type:</strong> Hub Pickup</div>
              <div>• <strong>Fuel Policy:</strong> Full to Full</div>
            </div>
            <div style={{
              background: 'rgba(244, 63, 94, 0.05)',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              marginTop: '0.5rem'
            }}>
              <strong>Security Deposit:</strong> You must present a valid Driver's License and ID proof during vehicle pick up. Refundable deposit takes 3-5 days to credit back to your card.
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 8, 15, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999,
      padding: '1rem'
    }}>
      <div className="glass animate-fade-in-up" style={{
        width: '100%',
        maxWidth: '550px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-glass)',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--border-glass)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(255,255,255,0.02)'
        }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
              Option Details comparison
            </span>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, fontFamily: 'var(--font-heading)', margin: 0 }}>
              {option.provider} — {option.mode.toUpperCase().replace('_', ' ')}
            </h3>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.05)',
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
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Route Summary */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(255,255,255,0.02)',
            padding: '1rem',
            borderRadius: '12px',
            border: '1px solid var(--border-glass)'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>From</span>
              <strong style={{ fontSize: '1.05rem' }}>{option.source}</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Departs: {option.departureTime}</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Duration</span>
              <strong style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>{option.duration}</strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'right', textAlign: 'right' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>To</span>
              <strong style={{ fontSize: '1.05rem' }}>{option.destination}</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Arrives: {option.arrivalTime}</span>
            </div>
          </div>

          {/* Mode Specific content */}
          {renderModeSpecificInfo()}

          {/* Price & Guarantee details */}
          <div style={{
            borderTop: '1px solid var(--border-glass)',
            paddingTop: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Estimated Price</span>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'var(--font-heading)' }}>
                ₹{option.price}
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <ShieldCheck size={16} color="var(--accent-emerald)" />
              <span>Redirect Guarantee Enabled</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TravelDetails;
