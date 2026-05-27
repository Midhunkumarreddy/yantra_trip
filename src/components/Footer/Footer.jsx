import React from 'react';
import { Compass, Mail, Phone, MapPin, Globe } from 'lucide-react';
import './Footer.css';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer animate-fade">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div>
            <div className="footer-logo">
              <Compass size={24} style={{ color: 'var(--primary)' }} />
              <span>VoyageGo</span>
            </div>
            <p className="footer-desc">
              Your gateway to premium, bespoke travel experiences across India. We specialize in curating luxury, adventure, and heritage tours with unmatched on-road safety and live trip assistants.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-btn" aria-label="Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Youtube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.54a29 29 0 0 0 .46 5.12 2.78 2.78 0 0 0 1.95 1.96c1.71.46 8.59.46 8.59.46s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96 29 29 0 0 0 .46-5.12 29 29 0 0 0-.46-5.12z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Destinations</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('bookings'); }}>My Bookings</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('testimonials'); }}>Testimonials</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('faq'); }}>FAQs</a></li>
            </ul>
          </div>

          {/* Top Packages Shortcuts */}
          <div>
            <h4 className="footer-heading">Top Packages</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Goa Beach Escape</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Kashmir Paradise</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Kerala Backwaters</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Ladakh Bike Trip</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="footer-heading">Contact Us</h4>
            <div className="footer-contact-item">
              <MapPin size={16} className="footer-contact-icon" />
              <span>102, Premium Regency, DLF Phase 3, Gurugram, HR, India</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} className="footer-contact-icon" />
              <span>+91 98765 43210</span>
            </div>
            <div className="footer-contact-item">
              <Mail size={16} className="footer-contact-icon" />
              <span>support@voyagego.in</span>
            </div>
            <div className="footer-contact-item">
              <Globe size={16} className="footer-contact-icon" />
              <span>www.voyagego.in</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} VoyageGo Private Limited. Made with ❤️ in India.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#" style={{ hover: 'color: white' }}>Privacy Policy</a>
            <a href="#" style={{ hover: 'color: white' }}>Terms of Service</a>
            <a href="#" style={{ hover: 'color: white' }}>Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
