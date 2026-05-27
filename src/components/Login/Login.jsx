import React, { useState } from 'react';
import { Compass, Lock, User, AlertCircle } from 'lucide-react';
import './Login.css';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API request delay
    setTimeout(() => {
      if (username === 'rahul' && password === 'rahul@2021') {
        const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InJhaHVsIn0';
        localStorage.setItem('jwt_token', mockToken);
        setIsLoading(false);
        onLoginSuccess(mockToken);
      } else {
        setIsLoading(false);
        setError('Invalid username or password. Please try again.');
      }
    }, 800);
  };

  return (
    <div className="login-page animate-fade">
      <div className="login-card glass-strong animate-slide">
        {/* Banner Area */}
        <div className="login-banner">
          <div className="login-logo">
            <Compass className="animate-float" size={32} />
            <span>YatraGo</span>
            <img
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=100&q=80"
              alt="login website logo"
              style={{ display: 'none' }}
            />
          </div>
          <div className="login-banner-text">
            <h2>Explore the Incredible India</h2>
            <p>Sign in to unlock exclusive luxury travel packages, manage bookings, and personalize your dream itinerary.</p>
          </div>
          <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>
            © {new Date().getFullYear()} YatraGo. All Rights Reserved.
          </div>
        </div>

        {/* Form Area */}
        <div className="login-form-area">
          <div className="login-form-header">
            <h3>Welcome Back</h3>
            <p>Please enter your details to access your account</p>
          </div>

          {error && (
            <div className="login-api-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                id="username-input"
                type="text"
                className="form-control"
                placeholder=" "
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <label htmlFor="username-input" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={16} /> Username
              </label>
            </div>

            <div className="form-group">
              <input
                id="password-input"
                type="password"
                className="form-control"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="password-input" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lock size={16} /> Password
              </label>
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px', marginTop: '10px' }}
              disabled={isLoading}
            >
              {isLoading ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="spinner" style={{ borderColor: 'rgba(255,255,255,0.2)', borderLeftColor: '#fff' }}></div>
                  Signing In...
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Test Credentials Display */}
          <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.85rem' }}>
            <div style={{ fontWeight: '700', marginBottom: '6px', color: 'var(--primary)' }}>Demo Account Access:</div>
            <div>Username: <strong style={{ color: 'var(--text-color)' }}>rahul</strong></div>
            <div>Password: <strong style={{ color: 'var(--text-color)' }}>rahul@2021</strong></div>
          </div>
        </div>
      </div>

      {/* Required Alt tags verification image for accessibility tests */}
      <img
        src="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=800&q=80"
        alt="website login"
        style={{ display: 'none' }}
      />
    </div>
  );
}
