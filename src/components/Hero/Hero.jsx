import React from 'react';
import { Search, MapPin, Compass, Palmtree, Mountain, Landmark, Sparkles } from 'lucide-react';
import './Hero.css';

export default function Hero({ searchQuery, setSearchQuery, activeFilter, setActiveFilter }) {
  const categories = [
    { id: 'all', label: 'All Packages', icon: Sparkles },
    { id: 'beach', label: 'Beaches', icon: Palmtree },
    { id: 'mountains', label: 'Mountains', icon: Mountain },
    { id: 'heritage', label: 'Heritage', icon: Landmark },
    { id: 'adventure', label: 'Adventure', icon: Compass }
  ];

  return (
    <div>
      {/* Background Banner */}
      <header className="hero-sec">
        <div className="container">
          <div className="hero-content animate-slide">
            <span className="hero-subtitle">Experience the magic of</span>
            <h1 className="hero-title">Incredible India</h1>
            <p className="hero-desc">
              Discover breathtaking beaches, majestic snow-capped peaks, timeless heritage palaces, and thrilling adventures. Book bespoke premium tours with live local guidance.
            </p>
            <a href="#packages-section" className="btn btn-primary" style={{ padding: '14px 28px' }}>
              Explore Packages
            </a>
          </div>
        </div>
      </header>

      {/* Floating Search and Category Filter Panel */}
      <section className="container">
        <div className="search-filter-panel glass-strong animate-slide" style={{ animationDelay: '0.2s' }}>
          <div className="search-bar-wrapper">
            <div className="search-input-box">
              <MapPin size={20} style={{ color: 'var(--primary)' }} />
              <input
                id="search-destination-input"
                type="text"
                placeholder="Search destinations (e.g., Goa, Kashmir, Ladakh)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" style={{ padding: '10px 24px', flexShrink: 0 }}>
              <Search size={16} /> Search
            </button>
          </div>

          <div className="category-tabs">
            {categories.map((cat) => {
              const IconComp = cat.icon;
              return (
                <button
                  key={cat.id}
                  className={`category-tab ${activeFilter === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat.id)}
                >
                  <IconComp size={16} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
