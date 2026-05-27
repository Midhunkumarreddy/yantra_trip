import React from 'react';
import { Calendar, Users, MapPin, Sparkles, Inbox, Trash2 } from 'lucide-react';
import './MyBookings.css';

export default function MyBookings({ bookings, onCancelBooking, onNavigateHome }) {
  return (
    <section className="my-bookings-container animate-fade">
      <div className="section-header" style={{ marginBottom: '32px' }}>
        <span className="section-subtitle">Your Travel Plans</span>
        <h2 className="section-title">Manage My Bookings</h2>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-bookings-state glass animate-slide">
          <Inbox className="empty-bookings-icon animate-float" />
          <h3>No Bookings Recorded Yet</h3>
          <p>
            You have not booked any tourism packages. Discover beautiful destinations in India and book your trip now!
          </p>
          <button 
            className="btn btn-primary" 
            onClick={onNavigateHome}
          >
            Explore India Packages <Sparkles size={16} />
          </button>
        </div>
      ) : (
        <div className="animate-slide">
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-card-item glass">
              <div className="booking-item-details">
                <span className="booking-status-tag confirmed">
                  {booking.status}
                </span>
                <h4 style={{ marginTop: '8px' }}>{booking.package}</h4>
                
                <div className="booking-item-meta">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} style={{ color: 'var(--primary)' }} />
                    <span>{booking.dates.startDate} to {booking.dates.endDate}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Users size={14} style={{ color: 'var(--primary)' }} />
                    <span>{booking.guests.adults} Adults, {booking.guests.children} Kids</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={14} style={{ color: 'var(--primary)' }} />
                    <span>From: {booking.details.startLocation}</span>
                  </div>
                  {booking.assistance.needed && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981', fontWeight: 600 }}>
                      <Sparkles size={14} />
                      <span>Local Assistance Bundle Included</span>
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>
                  ₹{booking.totalPrice.toLocaleString('en-IN')}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Booked on {booking.bookingDate}
                </div>
                <button
                  onClick={() => onCancelBooking(booking.id)}
                  className="btn btn-secondary"
                  style={{ 
                    padding: '8px 12px', 
                    fontSize: '0.8rem', 
                    color: '#ef4444', 
                    borderColor: 'rgba(239, 68, 68, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Trash2 size={14} /> Cancel Trip
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
