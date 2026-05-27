import React, { useState } from 'react';
import { Star, Check, Send, ChevronDown } from 'lucide-react';
import './ExtraSections.css';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Aishwarya Roy',
    role: 'Solo Explorer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    quote: 'The Kashmir Paradise package was absolutely incredible! Everything from houseboats to transport was extremely premium. VoyageGo makes trip planning stress-free.',
    rating: 5
  },
  {
    id: 2,
    name: 'Vikram Malhotra',
    role: 'Adventure Vlogger',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    quote: 'Ladakh Bike Trip was organized spectacularly. Highly skilled tour guides, outstanding local backup support, and top-tier Royal Enfield bikes. 10/10 recommended!',
    rating: 5
  },
  {
    id: 3,
    name: 'Priyanka & Amit',
    role: 'Honeymooners',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    quote: 'We booked the Kerala houseboat tour. The sunset views, fresh local seafood, and glassmorphism luxury service were unforgettable. Truly a premium experience.',
    rating: 5
  }
];

const FAQS = [
  {
    id: 'faq-1',
    question: 'How do I cancel my booking and get a refund?',
    answer: 'You can easily cancel your booking under the "My Bookings" section. Refunds are processed automatically to the original payment source (UPI/Card) within 3-5 business days.'
  },
  {
    id: 'faq-2',
    question: 'Are flight/train fares included in the base packages?',
    answer: 'Base packages cover premium local stays, sightseeing, and inter-city travel. You can select "Travel Assistance Needed" in Step 4 of the wizard to add flight or train booking support.'
  },
  {
    id: 'faq-3',
    question: 'Do you offer customized group packages?',
    answer: 'Yes! We support custom itineraries. In Step 1 of the booking form, you can enter any custom start and destination locations to bundle a personalized travel pack.'
  },
  {
    id: 'faq-4',
    question: 'Is tour insurance included in travel assistance?',
    answer: 'Yes! When you check "Travel Assistance" and choose the "Insurance Support" dropdown, comprehensive travel insurance is bundled to protect you against medical emergencies and cancellations.'
  }
];

const GALLERY_IMAGES = [
  { id: 1, src: 'https://images.unsplash.com/photo-1548252281-5d666d6cc8f9?auto=format&fit=crop&w=400&q=80', title: 'Himalayan Ridge', loc: 'Manali', class: 'col-span-2' },
  { id: 2, src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80', title: 'Sunset Sands', loc: 'Goa', class: '' },
  { id: 3, src: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=400&q=80', title: 'Houseboat Canal', loc: 'Kerala', class: 'row-span-2' },
  { id: 4, src: 'https://images.unsplash.com/photo-1477584322811-5a3eeec54a5a?auto=format&fit=crop&w=400&q=80', title: 'Amber Fort', loc: 'Jaipur', class: '' },
  { id: 5, src: 'https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=400&q=80', title: 'Royal Palace Lights', loc: 'Mysore', class: 'col-span-2' },
  { id: 6, src: 'https://images.unsplash.com/photo-1561361062-6522af7afe63?auto=format&fit=crop&w=400&q=80', title: 'Spiritual Ganga', loc: 'Varanasi', class: '' }
];

export default function ExtraSections() {
  const [openFaq, setOpenFaq] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmailError('');
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      {/* Travel Gallery Section */}
      <section id="gallery" className="gallery-sec">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Visual Inspirations</span>
            <h2 className="section-title">Wanderlust Travel Gallery</h2>
          </div>

          <div className="gallery-grid">
            {GALLERY_IMAGES.map((img) => (
              <div key={img.id} className={`gallery-item ${img.class} animate-slide`}>
                <img src={img.src} alt={img.title} loading="lazy" />
                <div className="gallery-overlay">
                  <div className="gallery-text">
                    <h4>{img.title}</h4>
                    <p>{img.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-sec">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Traveler Reviews</span>
            <h2 className="section-title">Loved by 10,000+ Explorers</h2>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="testimonial-card glass animate-slide">
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="testimonial-user">
                  <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                  <div className="testimonial-info">
                    <h4>{t.name}</h4>
                    <p>{t.role}</p>
                    <div className="testimonial-stars">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={12} fill="#fbbf24" stroke="#fbbf24" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="faq-sec">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Have Questions?</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-container">
            {FAQS.map((faq) => (
              <div 
                key={faq.id} 
                className={`faq-item glass ${openFaq === faq.id ? 'open' : ''}`}
              >
                <div 
                  className="faq-question" 
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className="faq-icon" size={18} />
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <section className="newsletter-sec">
        <div className="container">
          <div className="newsletter-content animate-slide">
            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary)', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
              Stay Updated
            </span>
            <h2 className="newsletter-title">Subscribe to Luxury Travel Deals</h2>
            <p className="newsletter-desc">
              Join our weekly newsletter to get exclusive seasonal discounts of up to 40% on luxury India tourism packages. No spam, unsubscribe anytime.
            </p>

            {subscribed ? (
              <div className="newsletter-success animate-fade">
                <Check size={18} style={{ display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }} />
                <span>Subscription successful! Welcome to the VoyageGo club.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <div style={{ flex: 1, position: 'relative' }}>
                  <input
                    type="email"
                    placeholder="Enter your personal email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {emailError && (
                    <span className="error-msg" style={{ position: 'absolute', bottom: '-24px', left: '0' }}>
                      {emailError}
                    </span>
                  )}
                </div>
                <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Subscribe <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
