import { useReducer } from 'react';
import { useNavigate } from '../utils/customRouter';
import BookingForm from '../components/BookingForm';
import { initializeTimes, updateTimes } from '../utils/reducer';
import { submitAPI } from '../utils/api';

export default function BookingPage() {
  const navigate = useNavigate();

  // Initialize availableTimes using the reducer and mock API (for today's date)
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    initializeTimes()
  );

  const handleBookingSubmit = (bookingData) => {
    // Call submitAPI from the mock API utility
    const success = submitAPI(bookingData);
    
    if (success) {
      // Store in localStorage as backup and pass via router state for instant display
      localStorage.setItem('lastBooking', JSON.stringify(bookingData));
      
      // Navigate to the confirmed page with booking details in state
      navigate('/confirmed', { state: bookingData });
    } else {
      alert('There was a problem submitting your reservation. Please try again.');
    }
  };

  return (
    <main className="booking-page">
      <div className="booking-banner">
        <h1>Reservations</h1>
        <p>Experience authentic Mediterranean cuisine crafted with love. Reserve your table below.</p>
      </div>
      <div className="booking-container">
        <div className="booking-info-box">
          <h2>Join Us at Little Lemon</h2>
          <p>
            We take reservations for lunch and dinner. For special events, private parties, 
            or groups of 10+, please contact us directly.
          </p>
          <div className="info-details">
            <div className="info-item">
              <strong>Hours of Operation</strong>
              <p>Mon - Fri: 11:30 AM - 10:00 PM</p>
              <p>Sat - Sun: 11:00 AM - 11:00 PM</p>
            </div>
            <div className="info-item">
              <strong>Location</strong>
              <p>123 Lemon Tree Lane,</p>
              <p>Chicago, IL 60611</p>
            </div>
            <div className="info-item">
              <strong>Contact Details</strong>
              <p>Phone: <a href="tel:+13125550190">(312) 555-0190</a></p>
              <p>Email: <a href="mailto:reservations@littlelemon.com">reservations@littlelemon.com</a></p>
            </div>
          </div>
        </div>
        
        {/* Booking Form Component */}
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          onSubmit={handleBookingSubmit}
        />
      </div>
    </main>
  );
}
