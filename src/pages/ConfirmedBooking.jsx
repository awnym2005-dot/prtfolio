import { useLocation, Link } from '../utils/customRouter';

export default function ConfirmedBooking() {
  const location = useLocation();
  
  // Try to read reservation details from state, fall back to localStorage if refreshed
  let booking = location.state;
  if (!booking) {
    const saved = localStorage.getItem('lastBooking');
    if (saved) {
      try {
        booking = JSON.parse(saved);
      } catch (e) {
        booking = null;
      }
    }
  }

  // Fallback defaults if no reservation data exists
  const displayBooking = booking || {
    firstName: 'Guest',
    lastName: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    occasion: 'Special Occasion',
    seating: 'indoor',
    email: 'your-email@example.com',
  };

  const formatDate = (dateStr) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', options);
  };

  return (
    <main className="confirmed-page">
      <div className="confirmed-card">
        {/* Animated Success Checkmark Icon */}
        <div className="success-icon-wrapper" aria-hidden="true">
          <svg className="success-checkmark" viewBox="0 0 52 52">
            <circle className="success-checkmark-circle" cx="26" cy="26" r="25" fill="none" />
            <path className="success-checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
          </svg>
        </div>

        <h1>Reservation Confirmed!</h1>
        <p className="confirmed-lead-text">
          Thank you, <strong>{displayBooking.firstName}</strong>! Your table at Little Lemon has been reserved.
        </p>

        {/* Details Table Summary */}
        <div className="booking-summary-card">
          <h2>Booking Details</h2>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Date</span>
              <span className="summary-value">{formatDate(displayBooking.date)}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Time</span>
              <span className="summary-value">{displayBooking.time}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Guests</span>
              <span className="summary-value">{displayBooking.guests} {displayBooking.guests === 1 ? 'Person' : 'People'}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Occasion</span>
              <span className="summary-value">{displayBooking.occasion}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Seating Preference</span>
              <span className="summary-value" style={{ textTransform: 'capitalize' }}>
                {displayBooking.seating} Seating
              </span>
            </div>
          </div>
        </div>

        {/* Contact Info Card */}
        <div className="guest-details-card">
          <h2>Primary Contact Info</h2>
          <p><strong>Name:</strong> {displayBooking.firstName} {displayBooking.lastName}</p>
          <p><strong>Email:</strong> {displayBooking.email}</p>
          {displayBooking.phone && <p><strong>Phone:</strong> {displayBooking.phone}</p>}
        </div>

        {/* Preparation guidelines */}
        <div className="preparation-notices">
          <h3>Important Information</h3>
          <ul>
            <li>Please arrive 10 minutes prior to your reservation time to ensure you are seated promptly.</li>
            <li>We hold tables for a maximum of 15 minutes after the reservation time.</li>
            <li>Need to modify or cancel your booking? Call us directly at <a href="tel:+13125550190">(312) 555-0190</a> or reply directly to your email confirmation.</li>
          </ul>
        </div>

        <Link to="/" className="btn btn-primary btn-confirmed-back" role="button">
          Return to Home
        </Link>
      </div>
    </main>
  );
}
