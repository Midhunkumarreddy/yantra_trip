import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Packages from './components/Packages/Packages';
import BookingWizard from './components/BookingWizard/BookingWizard';
import MyBookings from './components/MyBookings/MyBookings';
import ExtraSections from './components/ExtraSections/ExtraSections';
import Footer from './components/Footer/Footer';
import Login from './components/Login/Login';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('jwt_token') || null);
  const [currentTheme, setCurrentTheme] = useState(localStorage.getItem('theme') || 'light');
  const [activeTab, setActiveTab] = useState('home');
  
  // Selection package for booking
  const [selectedPackage, setSelectedPackage] = useState(null);
  
  // Search & Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  // Bookings list state
  const [bookings, setBookings] = useState([
    {
      id: 'booking-demo',
      package: 'Goa Beach Escape',
      details: {
        name: 'Rahul Kumar',
        startLocation: 'New Delhi',
        endLocation: 'Goa'
      },
      dates: {
        startDate: '2026-10-15',
        endDate: '2026-10-20'
      },
      guests: {
        adults: 2,
        children: 1,
        infants: 0
      },
      assistance: {
        needed: true,
        type: 'flight'
      },
      totalPrice: 47497,
      status: 'Confirmed',
      bookingDate: '05/27/2026'
    }
  ]);

  // Sync theme with HTML document element
  useEffect(() => {
    const root = document.documentElement;
    if (currentTheme === 'dark') {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }
    localStorage.setItem('theme', currentTheme);
  }, [currentTheme]);

  const handleToggleTheme = () => {
    setCurrentTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleLoginSuccess = (newToken) => {
    setToken(newToken);
    setActiveTab('home');
  };

  const handleLogout = () => {
    setToken(null);
    setActiveTab('home');
  };

  const handleBookNow = (pkg) => {
    setSelectedPackage(pkg);
    setActiveTab('booking-wizard');
    // Scroll window smoothly to stepper top
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleAddBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking? This action is irreversible.')) {
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    }
  };

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    if (tab === 'home' || tab === 'testimonials' || tab === 'faq') {
      setActiveTab('home');
      setTimeout(() => {
        const element = document.getElementById(tab === 'home' ? 'packages-section' : tab);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleNavigateHome = () => {
    setActiveTab('home');
  };

  // If not logged in, render the login page exclusively
  if (!token) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navigation Header */}
      <Navbar 
        currentTheme={currentTheme} 
        onToggleTheme={handleToggleTheme} 
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        activeTab={activeTab}
      />

      {/* Main Content Area */}
      <main style={{ flexGrow: 1, marginTop: '80px' }}>
        {activeTab === 'home' && (
          <div>
            <Hero 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
            <Packages 
              searchQuery={searchQuery}
              activeFilter={activeFilter}
              onBookNow={handleBookNow}
            />
            <ExtraSections />
          </div>
        )}

        {activeTab === 'booking-wizard' && (
          <BookingWizard 
            selectedPackage={selectedPackage}
            onAddBooking={handleAddBooking}
            onNavigateHome={handleNavigateHome}
          />
        )}

        {activeTab === 'bookings' && (
          <MyBookings 
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onNavigateHome={handleNavigateHome}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
