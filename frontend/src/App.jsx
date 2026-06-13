import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleContinue = () => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    if (!navigator.geolocation) {
      setError("Please turn on location services and try again.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const userAgent = navigator.userAgent;
        // Using ?q= as it is the standard format for Google Maps search/coordinates
        const googleMapUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

        const locationData = {
          latitude,
          longitude,
          accuracy,
          userAgent,
          googleMapUrl
        };

        try {
          // Send data to the existing backend API
          const response = await axios.post('http://localhost:5000/api/locations', locationData);
          
          if (response.status === 201 || response.status === 200) {
            setLocation(locationData);
            setSuccess(true);
          }
        } catch (err) {
          setError("Please turn on location services and try again.");
          console.error(err);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setError("Location permission is required to continue.");
        } else {
          setError("Please turn on location services and try again.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <div className="wrapper">
      <div className="access-card">
        <div className="icon-container">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
        </div>
        
        <h1 className="title">Secure Access</h1>
        <p className="message">Please allow location access to continue.</p>

        {!success && (
          <button 
            onClick={handleContinue} 
            disabled={loading}
            className="continue-btn"
          >
            {loading ? 'Checking access...' : 'Continue'}
          </button>
        )}

        {error && <div className="error-alert">{error}</div>}

        {success && (
          <div className="success-content">
            <div className="success-badge">Access granted.</div>
            
            <div className="test-info">
              <p className="test-label">Debug Information:</p>
              <div className="info-grid">
                <span>Lat:</span> <span>{location.latitude.toFixed(6)}</span>
                <span>Lng:</span> <span>{location.longitude.toFixed(6)}</span>
                <span>Acc:</span> <span>{location.accuracy.toFixed(1)}m</span>
              </div>
              <a 
                href={location.googleMapUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="map-link"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
