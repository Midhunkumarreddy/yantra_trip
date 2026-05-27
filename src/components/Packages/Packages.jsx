import React from 'react';
import { Clock, Star, MapPin } from 'lucide-react';
import './Packages.css';

export const TOURISM_PACKAGES = [
  {
    id: 'pkg-goa',
    name: 'Goa Beach Escape',
    category: 'beach',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    description: 'Relax on sun-kissed beaches, enjoy thrilling water sports, and explore vibrant shacks in North & South Goa.',
    price: 14999,
    duration: '5 Days / 4 Nights',
    rating: 4.8
  },
  {
    id: 'pkg-kashmir',
    name: 'Kashmir Paradise',
    category: 'mountains',
    image: 'https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?auto=format&fit=crop&w=600&q=80',
    description: 'Immerse in the breathtaking beauty of Gulmarg, enjoy a Shikara ride on Dal Lake, and walk through Mughal Gardens.',
    price: 24999,
    duration: '7 Days / 6 Nights',
    rating: 4.9
  },
  {
    id: 'pkg-kerala',
    name: 'Kerala Backwaters',
    category: 'beach',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80',
    description: 'Glide along serene backwaters in a traditional houseboat, surrounded by coconut palms and emerald paddy fields.',
    price: 19999,
    duration: '6 Days / 5 Nights',
    rating: 4.7
  },
  {
    id: 'pkg-manali',
    name: 'Manali Adventure',
    category: 'mountains',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80',
    description: 'Embark on thrilling treks, experience paragliding in Solang Valley, and marvel at the snow-laden Rohtang Pass.',
    price: 12499,
    duration: '4 Days / 3 Nights',
    rating: 4.6
  },
  {
    id: 'pkg-rajasthan',
    name: 'Rajasthan Heritage Tour',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1477584322811-5a3eeec54a5a?auto=format&fit=crop&w=600&q=80',
    description: 'Explore grand forts, witness majestic desert sunsets in Jaisalmer, and experience royal heritage in Udaipur.',
    price: 21999,
    duration: '8 Days / 7 Nights',
    rating: 4.8
  },
  {
    id: 'pkg-ooty',
    name: 'Ooty Hills',
    category: 'mountains',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=600&q=80',
    description: 'Walk through expansive tea estates, ride the historic Nilgiri toy train, and admire beautiful botanical gardens.',
    price: 11999,
    duration: '4 Days / 3 Nights',
    rating: 4.5
  },
  {
    id: 'pkg-andaman',
    name: 'Andaman Islands',
    category: 'beach',
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=600&q=80',
    description: 'Dive into turquoise waters on Radhanagar Beach, witness rich coral reefs, and explore cellular jail history.',
    price: 29999,
    duration: '6 Days / 5 Nights',
    rating: 4.9
  },
  {
    id: 'pkg-ladakh',
    name: 'Ladakh Bike Trip',
    category: 'adventure',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80',
    description: 'Ride across high mountain passes, witness the stunning Pangong Lake, and explore historical Buddhist monasteries.',
    price: 34999,
    duration: '9 Days / 8 Nights',
    rating: 4.9
  },
  {
    id: 'pkg-darjeeling',
    name: 'Darjeeling Tea Gardens',
    category: 'mountains',
    image: 'https://images.unsplash.com/photo-1557937924-f3c959779df9?auto=format&fit=crop&w=600&q=80',
    description: 'Watch the sunrise over Mount Kanchenjunga from Tiger Hill and walk through aromatic, lush green tea fields.',
    price: 13499,
    duration: '5 Days / 4 Nights',
    rating: 4.6
  },
  {
    id: 'pkg-mysore',
    name: 'Mysore Palace Tour',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=600&q=80',
    description: 'Marvel at the spectacular light display of Mysore Palace, climb Chamundi Hills, and buy rich sandalwood souvenirs.',
    price: 9999,
    duration: '3 Days / 2 Nights',
    rating: 4.5
  },
  {
    id: 'pkg-varanasi',
    name: 'Varanasi Spiritual Tour',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1561361062-6522af7afe63?auto=format&fit=crop&w=600&q=80',
    description: 'Observe the grand Ganga Aarti ceremonies on Dashashwamedh Ghat and walk through sacred narrow lanes.',
    price: 10499,
    duration: '4 Days / 3 Nights',
    rating: 4.7
  },
  {
    id: 'pkg-shimla',
    name: 'Shimla Snow Trip',
    category: 'mountains',
    image: 'https://images.unsplash.com/photo-1548252281-5d666d6cc8f9?auto=format&fit=crop&w=600&q=80',
    description: 'Stroll down Mall Road, ride the scenic Kalka-Shimla toy train, and enjoy adventure snow tubing at Kufri.',
    price: 14499,
    duration: '5 Days / 4 Nights',
    rating: 4.6
  },
  {
    id: 'pkg-hyderabad',
    name: 'Hyderabad City Tour',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1608958220963-6b45567bc954?auto=format&fit=crop&w=600&q=80',
    description: 'Admire the grand architecture of Charminar, explore the massive Golconda Fort, and taste authentic royal Biryani.',
    price: 8999,
    duration: '3 Days / 2 Nights',
    rating: 4.4
  },
  {
    id: 'pkg-hampi',
    name: 'Hampi Heritage',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1600100397995-1f9e2cd1e8fe?auto=format&fit=crop&w=600&q=80',
    description: 'Step back in time among the historic ruins of the Vijayanagara Empire, stone chariots, and grand temples.',
    price: 12999,
    duration: '4 Days / 3 Nights',
    rating: 4.7
  },
  {
    id: 'pkg-coorg',
    name: 'Coorg Nature Retreat',
    category: 'adventure',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80',
    description: 'Unwind at beautiful coffee estates, witness the mist-clad hills of Scotland of India, and enjoy river rafting.',
    price: 11499,
    duration: '4 Days / 3 Nights',
    rating: 4.6
  },
  {
    id: 'pkg-jaipur',
    name: 'Jaipur Royal Experience',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=600&q=80',
    description: 'Visit the majestic Amer Fort, admire Hawa Mahal, shop for colored gemstones, and dine at Chokhi Dhani.',
    price: 15999,
    duration: '5 Days / 4 Nights',
    rating: 4.8
  }
];

export default function Packages({ searchQuery, activeFilter, onBookNow }) {
  const filteredPackages = TOURISM_PACKAGES.filter((pkg) => {
    const matchesCategory = activeFilter === 'all' || pkg.category === activeFilter;
    const matchesSearch =
      pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="packages-section" className="packages-sec container animate-fade">
      <div className="section-header">
        <span className="section-subtitle">Curated Experiences</span>
        <h2 className="section-title">Popular Indian Destinies</h2>
      </div>

      {filteredPackages.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <MapPin size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
          <h3>No Packages Found</h3>
          <p style={{ color: 'var(--text-muted)' }}>We couldn't find any destination matching "{searchQuery}". Try modifying your search query.</p>
        </div>
      ) : (
        <div className="grid-3">
          {filteredPackages.map((pkg) => (
            <article key={pkg.id} className="package-card animate-slide">
              <div className="package-image">
                <img src={pkg.image} alt={pkg.name} loading="lazy" />
                <span className="package-tag">{pkg.category.toUpperCase()}</span>
              </div>
              
              <div className="package-details">
                <div className="package-meta">
                  <div className="package-meta-item">
                    <Clock size={14} style={{ color: 'var(--primary)' }} />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="package-rating">
                    <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
                    <span>{pkg.rating}</span>
                  </div>
                </div>

                <h3 className="package-title">{pkg.name}</h3>
                <p className="package-desc">{pkg.description}</p>

                <div className="package-footer">
                  <div className="package-price">
                    ₹{pkg.price.toLocaleString('en-IN')}
                    <span>/person</span>
                  </div>
                  <button 
                    onClick={() => onBookNow(pkg)} 
                    className="btn btn-primary"
                    style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
