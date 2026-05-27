import React, { useState } from 'react';
import { 
  User, Calendar, Users, HelpCircle, CreditCard, CheckSquare, 
  ArrowRight, ArrowLeft, Plus, Minus, ShieldCheck, Check, 
  MapPin, CheckCircle, Ticket, Plane, Train, Bus, Car, Hotel, 
  Compass, ShieldAlert, Award
} from 'lucide-react';
import './BookingWizard.css';

const ASSISTANCE_OPTIONS = [
  { value: 'flight', label: 'Flight Booking', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=400&q=80', icon: Plane },
  { value: 'train', label: 'Train Booking', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=400&q=80', icon: Train },
  { value: 'bus', label: 'Bus Booking', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400&q=80', icon: Bus },
  { value: 'car', label: 'Car Rental', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80', icon: Car },
  { value: 'hotel', label: 'Hotel Reservation', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80', icon: Hotel },
  { value: 'guide', label: 'Tour Guide', image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=400&q=80', icon: Compass },
  { value: 'insurance', label: 'Insurance Support', image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=400&q=80', icon: ShieldCheck }
];

export default function BookingWizard({ selectedPackage, onAddBooking, onNavigateHome }) {
  const [activeStep, setActiveStep] = useState(1);
  const [isPaymentSimulating, setIsPaymentSimulating] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  // Form State Values
  const [details, setDetails] = useState({
    name: '',
    startLocation: '',
    endLocation: selectedPackage ? selectedPackage.name : ''
  });

  const [dates, setDates] = useState({
    startDate: '',
    endDate: ''
  });

  const [guests, setGuests] = useState({
    adults: 1,
    children: 0,
    infants: 0
  });

  const [assistance, setAssistance] = useState({
    needed: false,
    type: 'flight'
  });

  const [payment, setPayment] = useState({
    method: 'card',
    cardNumber: '',
    expiry: '',
    cvv: '',
    upiId: ''
  });

  // Validation States
  const [errors, setErrors] = useState({});

  const handleNext = () => {
    const newErrors = {};

    if (activeStep === 1) {
      if (!details.name.trim()) newErrors.name = 'Enter your name';
      if (!details.startLocation.trim()) newErrors.startLocation = 'Enter your start location';
      if (!details.endLocation.trim()) newErrors.endLocation = 'Enter your end location';
    } 
    
    else if (activeStep === 2) {
      if (!dates.startDate) newErrors.startDate = 'Select start date';
      if (!dates.endDate) newErrors.endDate = 'Select end date';
      if (dates.startDate && dates.endDate) {
        const start = new Date(dates.startDate);
        const end = new Date(dates.endDate);
        if (end < start) {
          newErrors.endDate = 'The end date cannot be less than the start date';
        }
      }
    } 
    
    else if (activeStep === 5) {
      if (payment.method === 'card' || payment.method === 'debit') {
        if (!payment.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
        if (!payment.expiry.trim()) newErrors.expiry = 'Expiry is required';
        if (!payment.cvv.trim()) newErrors.cvv = 'CVV is required';
      } else if (payment.method === 'upi') {
        if (!payment.upiId.trim() || !payment.upiId.includes('@')) {
          newErrors.upiId = 'Valid UPI ID required (e.g. username@bank)';
        }
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    if (activeStep < 6) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrev = () => {
    if (activeStep > 1) {
      setErrors({});
      setActiveStep(activeStep - 1);
    }
  };

  const handleGuestCount = (type, action) => {
    setGuests(prev => {
      const val = prev[type];
      let newVal = val;
      if (action === 'inc') newVal = val + 1;
      if (action === 'dec') {
        if (type === 'adults' && val > 1) newVal = val - 1;
        if (type !== 'adults' && val > 0) newVal = val - 1;
      }
      return { ...prev, [type]: newVal };
    });
  };

  // Pricing Calculation
  const basePackagePrice = selectedPackage ? selectedPackage.price : 12500;
  const travelersCount = guests.adults + guests.children;
  const assistanceSurcharge = assistance.needed ? 2500 : 0;
  const totalPrice = (travelersCount * basePackagePrice) + (guests.infants * basePackagePrice * 0.25) + assistanceSurcharge;

  const handlePayment = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (payment.method === 'card' || payment.method === 'debit') {
      if (!payment.cardNumber.trim()) newErrors.cardNumber = 'Card details required';
      if (!payment.expiry.trim()) newErrors.expiry = 'Expiry required';
      if (!payment.cvv.trim()) newErrors.cvv = 'CVV required';
    } else if (payment.method === 'upi') {
      if (!payment.upiId.trim() || !payment.upiId.includes('@')) {
        newErrors.upiId = 'UPI ID required';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsPaymentSimulating(true);

    setTimeout(() => {
      setIsPaymentSimulating(false);
      setActiveStep(6);
    }, 1500);
  };

  const handleReset = () => {
    setDetails({
      name: '',
      startLocation: '',
      endLocation: selectedPackage ? selectedPackage.name : ''
    });
    setDates({ startDate: '', endDate: '' });
    setGuests({ adults: 1, children: 0, infants: 0 });
    setAssistance({ needed: false, type: 'flight' });
    setPayment({ method: 'card', cardNumber: '', expiry: '', cvv: '', upiId: '' });
    setErrors({});
    setIsBooked(false);
    setActiveStep(1);
  };

  const handleConfirmBooking = () => {
    const newBooking = {
      id: 'booking-' + Date.now(),
      package: selectedPackage ? selectedPackage.name : details.endLocation,
      details,
      dates,
      guests,
      assistance,
      totalPrice,
      status: 'Confirmed',
      bookingDate: new Date().toLocaleDateString('en-US')
    };
    onAddBooking(newBooking);
    setIsBooked(true);
  };

  const selectedAssistance = ASSISTANCE_OPTIONS.find(opt => opt.value === assistance.type) || ASSISTANCE_OPTIONS[0];

  const stepNodes = [
    { num: 1, label: 'Details', icon: User },
    { num: 2, label: 'Dates', icon: Calendar },
    { num: 3, label: 'Guests', icon: Users },
    { num: 4, label: 'Assistance', icon: HelpCircle },
    { num: 5, label: 'Payment', icon: CreditCard },
    { num: 6, label: 'Review', icon: CheckSquare }
  ];

  return (
    <section className="booking-wizard-sec container animate-fade">
      {/* Wizard Step Progress Stepper */}
      <div className="stepper-container">
        <div className="stepper-line">
          <div 
            className="stepper-line-progress" 
            style={{ width: `${((activeStep - 1) / (stepNodes.length - 1)) * 100}%` }}
          ></div>
        </div>
        {stepNodes.map((node) => {
          const NodeIcon = node.icon;
          const isActive = activeStep === node.num;
          const isCompleted = activeStep > node.num;
          return (
            <div 
              key={node.num} 
              className={`step-node ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
            >
              <div className="step-circle">
                {isCompleted ? <Check size={16} /> : <NodeIcon size={16} />}
              </div>
              <span className="step-label">{node.label}</span>
            </div>
          );
        })}
      </div>

      <div className="wizard-card glass-strong animate-slide">
        {/* Wizard Form Area */}
        {!isBooked ? (
          <div>
            <div className="wizard-header">
              <h3 className="wizard-title">
                {activeStep === 1 && 'Your Trip Details'}
                {activeStep === 2 && 'Choose Travel Dates'}
                {activeStep === 3 && 'Select Guests Count'}
                {activeStep === 4 && 'Travel Assistance Support'}
                {activeStep === 5 && 'Secure Payment'}
                {activeStep === 6 && 'Review and Confirm'}
              </h3>
              <p className="wizard-desc">
                {activeStep === 1 && 'Please fill in your primary details to start planning your vacation.'}
                {activeStep === 2 && 'Select your departures and arrival dates for Indian tourism packages.'}
                {activeStep === 3 && 'Specify the count of adult travelers, children, and infants.'}
                {activeStep === 4 && 'Check optional flight, hotel, train, or guide supports.'}
                {activeStep === 5 && 'Verify pricing and fill credit details or UPI address.'}
                {activeStep === 6 && 'Verify all selected packages and click Confirm to finalize.'}
              </p>
            </div>

            {/* STEP 1: YOUR DETAILS */}
            {activeStep === 1 && (
              <div className="animate-fade">
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  {details.name && details.startLocation && details.endLocation ? (
                    <div style={{ color: '#10b981', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle size={40} className="animate-float" />
                      <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Form is completely filled and ready!</span>
                    </div>
                  ) : (
                    <div style={{ color: 'var(--text-muted)' }}>
                      <p style={{ fontSize: '0.85rem' }}>Active step highlighted in blue. Please complete the form fields.</p>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <input
                    id="details-name-input"
                    type="text"
                    className="form-control"
                    placeholder=" "
                    value={details.name}
                    onChange={(e) => setDetails({ ...details, name: e.target.value })}
                  />
                  <label htmlFor="details-name-input" className="form-label">Full Name</label>
                </div>
                {errors.name && <span className="error-msg"><ShieldAlert size={14} /> {errors.name}</span>}

                <div className="form-group">
                  <input
                    id="details-start-input"
                    type="text"
                    className="form-control"
                    placeholder=" "
                    value={details.startLocation}
                    onChange={(e) => setDetails({ ...details, startLocation: e.target.value })}
                  />
                  <label htmlFor="details-start-input" className="form-label">Start Location</label>
                </div>
                {errors.startLocation && <span className="error-msg"><ShieldAlert size={14} /> {errors.startLocation}</span>}

                <div className="form-group">
                  <input
                    id="details-end-input"
                    type="text"
                    className="form-control"
                    placeholder=" "
                    value={details.endLocation}
                    onChange={(e) => setDetails({ ...details, endLocation: e.target.value })}
                  />
                  <label htmlFor="details-end-input" className="form-label">End Location (Destination)</label>
                </div>
                {errors.endLocation && <span className="error-msg"><ShieldAlert size={14} /> {errors.endLocation}</span>}
              </div>
            )}

            {/* STEP 2: DATE SELECTION */}
            {activeStep === 2 && (
              <div className="animate-fade">
                <div className="form-group">
                  <input
                    id="dates-start-input"
                    type="date"
                    className="form-control"
                    placeholder=" "
                    value={dates.startDate}
                    onChange={(e) => setDates({ ...dates, startDate: e.target.value })}
                  />
                  <label htmlFor="dates-start-input" className="form-label">Start Date</label>
                </div>
                {errors.startDate && <span className="error-msg"><ShieldAlert size={14} /> {errors.startDate}</span>}

                <div className="form-group">
                  <input
                    id="dates-end-input"
                    type="date"
                    className="form-control"
                    placeholder=" "
                    value={dates.endDate}
                    onChange={(e) => setDates({ ...dates, endDate: e.target.value })}
                  />
                  <label htmlFor="dates-end-input" className="form-label">End Date</label>
                </div>
                {errors.endDate && <span className="error-msg"><ShieldAlert size={14} /> {errors.endDate}</span>}
              </div>
            )}

            {/* STEP 3: GUESTS */}
            {activeStep === 3 && (
              <div className="animate-fade">
                <div className="guest-cards-grid">
                  {/* Adults */}
                  <div className="guest-card">
                    <div className="guest-icon-wrapper">
                      <User size={32} />
                    </div>
                    <div className="guest-type-name">Adults</div>
                    <div className="guest-type-desc">Ages 12 or above</div>
                    <div className="counter-controls">
                      <button 
                        className="counter-btn" 
                        onClick={() => handleGuestCount('adults', 'dec')}
                        disabled={guests.adults <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="counter-value">{guests.adults}</span>
                      <button 
                        className="counter-btn" 
                        onClick={() => handleGuestCount('adults', 'inc')}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="guest-card">
                    <div className="guest-icon-wrapper">
                      <Users size={32} style={{ color: '#2563eb' }} />
                    </div>
                    <div className="guest-type-name">Children</div>
                    <div className="guest-type-desc">Ages 2 to 11</div>
                    <div className="counter-controls">
                      <button 
                        className="counter-btn" 
                        onClick={() => handleGuestCount('children', 'dec')}
                        disabled={guests.children <= 0}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="counter-value">{guests.children}</span>
                      <button 
                        className="counter-btn" 
                        onClick={() => handleGuestCount('children', 'inc')}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Infants */}
                  <div className="guest-card">
                    <div className="guest-icon-wrapper">
                      <Compass size={32} style={{ color: '#0f172a' }} />
                    </div>
                    <div className="guest-type-name">Infants</div>
                    <div className="guest-type-desc">Under age 2</div>
                    <div className="counter-controls">
                      <button 
                        className="counter-btn" 
                        onClick={() => handleGuestCount('infants', 'dec')}
                        disabled={guests.infants <= 0}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="counter-value">{guests.infants}</span>
                      <button 
                        className="counter-btn" 
                        onClick={() => handleGuestCount('infants', 'inc')}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: TRAVEL ASSISTANCE */}
            {activeStep === 4 && (
              <div className="animate-fade">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    checked={assistance.needed}
                    onChange={(e) => setAssistance({ ...assistance, needed: e.target.checked })}
                  />
                  <span className="checkmark"></span>
                  <span style={{ fontWeight: '700' }}>Travel Assistance Needed</span>
                </label>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '32px', marginBottom: '24px' }}>
                  Tick this box to include custom bookings for flight, train, hotels, local tour guides or insurance support.
                </p>

                {assistance.needed && (
                  <div className="assistance-preview-card glass animate-slide">
                    <div className="form-group" style={{ textAlign: 'left' }}>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px', fontWeight: 600 }}>
                        Select Assistance Type
                      </label>
                      <select
                        className="select-control"
                        value={assistance.type}
                        onChange={(e) => setAssistance({ ...assistance, type: e.target.value })}
                      >
                        {ASSISTANCE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div style={{ marginTop: '20px' }}>
                      <h4 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        {React.createElement(selectedAssistance.icon, { size: 20, color: 'var(--primary)' })}
                        {selectedAssistance.label} Service
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Live reservation assistance included in your premium travel bundle.
                      </p>
                      <img 
                        src={selectedAssistance.image} 
                        alt={selectedAssistance.label} 
                        className="assistance-image animate-fade" 
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 5: PAYMENT SECTION */}
            {activeStep === 5 && (
              <div className="animate-fade">
                {isPaymentSimulating ? (
                  <div className="payment-loading">
                    <div className="spinner" style={{ width: '48px', height: '48px' }}></div>
                    <p>Securing connection & simulating transaction...</p>
                  </div>
                ) : (
                  <div className="payment-grid">
                    <div>
                      <div className="payment-methods-tabs">
                        <button
                          type="button"
                          className={`payment-tab ${payment.method === 'upi' ? 'active' : ''}`}
                          onClick={() => setPayment({ ...payment, method: 'upi' })}
                        >
                          UPI (GPay / PhonePe)
                        </button>
                        <button
                          type="button"
                          className={`payment-tab ${payment.method === 'card' ? 'active' : ''}`}
                          onClick={() => setPayment({ ...payment, method: 'card' })}
                        >
                          Credit Card
                        </button>
                        <button
                          type="button"
                          className={`payment-tab ${payment.method === 'debit' ? 'active' : ''}`}
                          onClick={() => setPayment({ ...payment, method: 'debit' })}
                        >
                          Debit Card
                        </button>
                        <button
                          type="button"
                          className={`payment-tab ${payment.method === 'netbanking' ? 'active' : ''}`}
                          onClick={() => setPayment({ ...payment, method: 'netbanking' })}
                        >
                          Net Banking
                        </button>
                        <button
                          type="button"
                          className={`payment-tab ${payment.method === 'wallet' ? 'active' : ''}`}
                          onClick={() => setPayment({ ...payment, method: 'wallet' })}
                        >
                          Wallets
                        </button>
                      </div>

                      {(payment.method === 'card' || payment.method === 'debit') && (
                        <div className="card-details-form animate-fade">
                          <div className="form-group">
                            <input
                              id="payment-card-input"
                              type="text"
                              className="form-control"
                              placeholder=" "
                              value={payment.cardNumber}
                              onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value.replace(/\D/g, '').substring(0, 16) })}
                            />
                            <label htmlFor="payment-card-input" className="form-label">Card Number (16 digits)</label>
                          </div>
                          {errors.cardNumber && <span className="error-msg"><ShieldAlert size={14} /> {errors.cardNumber}</span>}

                          <div className="grid-2">
                            <div className="form-group">
                              <input
                                id="payment-expiry-input"
                                type="text"
                                className="form-control"
                                placeholder=" "
                                value={payment.expiry}
                                onChange={(e) => setPayment({ ...payment, expiry: e.target.value.substring(0, 5) })}
                              />
                              <label htmlFor="payment-expiry-input" className="form-label">Expiry (MM/YY)</label>
                            </div>
                            <div className="form-group">
                              <input
                                id="payment-cvv-input"
                                type="password"
                                className="form-control"
                                placeholder=" "
                                value={payment.cvv}
                                onChange={(e) => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, '').substring(0, 3) })}
                              />
                              <label htmlFor="payment-cvv-input" className="form-label">CVV</label>
                            </div>
                          </div>
                          <div className="grid-2" style={{ marginTop: '-12px' }}>
                            {errors.expiry && <span className="error-msg"><ShieldAlert size={14} /> {errors.expiry}</span>}
                            {errors.cvv && <span className="error-msg"><ShieldAlert size={14} /> {errors.cvv}</span>}
                          </div>
                        </div>
                      )}

                      {payment.method === 'upi' && (
                        <div className="animate-fade">
                          <div className="form-group">
                            <input
                              id="payment-upi-input"
                              type="text"
                              className="form-control"
                              placeholder=" "
                              value={payment.upiId}
                              onChange={(e) => setPayment({ ...payment, upiId: e.target.value })}
                            />
                            <label htmlFor="payment-upi-input" className="form-label">UPI ID (e.g., rahul@oksbi)</label>
                          </div>
                          {errors.upiId && <span className="error-msg"><ShieldAlert size={14} /> {errors.upiId}</span>}
                        </div>
                      )}

                      {payment.method === 'netbanking' && (
                        <div className="assistance-preview-card glass animate-fade" style={{ textAlign: 'left', padding: '16px' }}>
                          <h4 style={{ fontSize: '0.95rem', marginBottom: '8px' }}>Select Bank</h4>
                          <select className="select-control">
                            <option>State Bank of India</option>
                            <option>HDFC Bank</option>
                            <option>ICICI Bank</option>
                            <option>Axis Bank</option>
                          </select>
                        </div>
                      )}

                      {payment.method === 'wallet' && (
                        <div className="assistance-preview-card glass animate-fade" style={{ textAlign: 'left', padding: '16px' }}>
                          <h4 style={{ fontSize: '0.95rem', marginBottom: '8px' }}>Select Wallet</h4>
                          <select className="select-control">
                            <option>Paytm Wallet</option>
                            <option>Amazon Pay</option>
                            <option>PhonePe Wallet</option>
                          </select>
                        </div>
                      )}
                    </div>

                    <div className="booking-summary-card glass">
                      <h4 className="summary-title">Booking Summary</h4>
                      <div className="summary-row">
                        <span className="review-label">Package:</span>
                        <span className="review-val" style={{ color: 'var(--primary)' }}>{selectedPackage ? selectedPackage.name : details.endLocation}</span>
                      </div>
                      <div className="summary-row">
                        <span className="review-label">Travelers:</span>
                        <span className="review-val">{guests.adults} Adults, {guests.children} Children</span>
                      </div>
                      {guests.infants > 0 && (
                        <div className="summary-row">
                          <span className="review-label">Infants:</span>
                          <span className="review-val">{guests.infants}</span>
                        </div>
                      )}
                      {assistance.needed && (
                        <div className="summary-row">
                          <span className="review-label">Assistance:</span>
                          <span className="review-val" style={{ color: '#10b981' }}>{selectedAssistance.label}</span>
                        </div>
                      )}
                      <div className="summary-row total">
                        <span>Total Price:</span>
                        <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 6: CONFIRMATION */}
            {activeStep === 6 && (
              <div className="animate-fade">
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.1)', color: '#10b981', padding: '8px 16px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 700 }}>
                    <CheckCircle size={16} /> Payment Successful & verified!
                  </div>
                </div>

                <div className="confirmation-review-box">
                  <div className="review-section">
                    <h4 className="review-sec-title">Contact & Route details</h4>
                    <div className="review-sec-content">
                      <div className="review-item">
                        <span className="review-label">Traveler Name: </span>
                        <span className="review-val">{details.name}</span>
                      </div>
                      <div className="review-item">
                        <span className="review-label">Route: </span>
                        <span className="review-val">{details.startLocation} → {details.endLocation}</span>
                      </div>
                    </div>
                  </div>

                  <div className="review-section">
                    <h4 className="review-sec-title">Travel Dates & Tour Package</h4>
                    <div className="review-sec-content">
                      <div className="review-item">
                        <span className="review-label">Tourism Package: </span>
                        <span className="review-val">{selectedPackage ? selectedPackage.name : 'Custom Itinerary'}</span>
                      </div>
                      <div className="review-item">
                        <span className="review-label">Dates: </span>
                        <span className="review-val">{dates.startDate} to {dates.endDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="review-section">
                    <h4 className="review-sec-title">Guests and Assistance</h4>
                    <div className="review-sec-content">
                      <div className="review-item">
                        <span className="review-label">Travelers count: </span>
                        <span className="review-val">
                          {guests.adults} Adults {guests.children > 0 && `, ${guests.children} Children`} {guests.infants > 0 && `, ${guests.infants} Infants`}
                        </span>
                      </div>
                      <div className="review-item">
                        <span className="review-label">Local Assistance: </span>
                        <span className="review-val">{assistance.needed ? selectedAssistance.label : 'None'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="review-section">
                    <h4 className="review-sec-title">Financials</h4>
                    <div className="review-sec-content">
                      <div className="review-item">
                        <span className="review-label">Payment Status: </span>
                        <span className="review-val" style={{ color: '#10b981' }}>Paid Online</span>
                      </div>
                      <div className="review-item">
                        <span className="review-label">Grand Total: </span>
                        <span className="review-val" style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>₹{totalPrice.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="wizard-footer">
              <button
                type="button"
                className={`btn btn-secondary ${activeStep === 1 ? 'btn-disabled' : ''}`}
                onClick={handlePrev}
                disabled={activeStep === 1}
                style={{ display: activeStep === 6 ? 'none' : 'flex' }}
              >
                <ArrowLeft size={16} /> Previous
              </button>

              {activeStep === 5 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handlePayment}
                  disabled={isPaymentSimulating}
                >
                  Pay Now ₹{totalPrice.toLocaleString('en-IN')}
                </button>
              ) : activeStep === 6 ? (
                <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleReset}
                    style={{ flex: 1 }}
                  >
                    Cancel Booking
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleConfirmBooking}
                    style={{ flex: 1 }}
                  >
                    Confirm Booking <Ticket size={16} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleNext}
                >
                  Next <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* TRIP CONFIRMED SUCCESS SCREEN */
          <div className="success-screen animate-fade">
            <div className="success-icon-container">
              <Award size={48} />
            </div>
            <h2>Trip Confirmed Successfully</h2>
            <p>
              Congratulations, <strong>{details.name}</strong>! Your luxury trip package to <strong>{selectedPackage ? selectedPackage.name : details.endLocation}</strong> is locked and verified. Booking ID: <strong>VG-{Math.floor(Math.random() * 900000) + 100000}</strong>.
            </p>

            <div className="review-sec-content glass" style={{ maxWidth: '420px', margin: '0 auto 32px', padding: '16px', borderRadius: '12px', textAlign: 'left' }}>
              <div><span className="review-label">Start Point:</span> <span className="review-val">{details.startLocation}</span></div>
              <div><span className="review-label">Total Paid:</span> <span className="review-val">₹{totalPrice.toLocaleString('en-IN')}</span></div>
              <div><span className="review-label">Start Date:</span> <span className="review-val">{dates.startDate}</span></div>
              <div><span className="review-label">Total Guests:</span> <span className="review-val">{guests.adults + guests.children + guests.infants} travelers</span></div>
            </div>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <button 
                className="btn btn-secondary" 
                onClick={onNavigateHome}
              >
                Go to Packages
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleReset}
              >
                Book New Trip
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
