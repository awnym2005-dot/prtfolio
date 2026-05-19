import { useState, useEffect } from 'react';

export default function BookingForm({ availableTimes, dispatch, onSubmit }) {
  // Get today's date in YYYY-MM-DD format for min date validation
  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const todayStr = getTodayDateString();

  // Form Fields State
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('Birthday');
  const [seating, setSeating] = useState('indoor');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Field Interacted/Touched State
  const [touched, setTouched] = useState({
    date: false,
    time: false,
    guests: false,
    firstName: false,
    lastName: false,
    email: false,
    phone: false,
  });

  // Validation Error State
  const [errors, setErrors] = useState({});

  // Auto-set the first available time when availableTimes changes
  useEffect(() => {
    if (availableTimes && availableTimes.length > 0) {
      if (!time || !availableTimes.includes(time)) {
        setTime(availableTimes[0]);
      }
    } else {
      setTime('');
    }
  }, [availableTimes, time]);

  // Run validation whenever inputs change or fields are touched
  useEffect(() => {
    validateForm();
  }, [date, time, guests, firstName, lastName, email, phone]);

  const validateForm = () => {
    const newErrors = {};

    // Date validation
    if (!date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(date);
      const today = new Date(todayStr);
      if (selectedDate < today) {
        newErrors.date = 'Reservation date cannot be in the past';
      }
    }

    // Time validation
    if (!time) {
      newErrors.time = 'Please select a reservation time';
    }

    // Guests validation
    if (!guests) {
      newErrors.guests = 'Number of guests is required';
    } else if (guests < 1) {
      newErrors.guests = 'Must reserve for at least 1 guest';
    } else if (guests > 10) {
      newErrors.guests = 'For parties larger than 10, please contact us directly at (312) 555-0190';
    }

    // First Name validation
    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    // Last Name validation
    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    // Email validation
    if (!email) {
      newErrors.email = 'Email address is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    // Phone validation
    if (!phone) {
      newErrors.phone = 'Phone number is required';
    } else {
      const phoneRegex = /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;
      if (!phoneRegex.test(phone)) {
        newErrors.phone = 'Format: 10 digits (e.g. 312-555-0190)';
      }
    }

    setErrors(newErrors);
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setDate(newDate);
    // Trigger reducer dispatch to update available times for this date
    dispatch({ type: 'UPDATE_TIMES', payload: newDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all fields as touched to show errors on submission attempt
    setTouched({
      date: true,
      time: true,
      guests: true,
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
    });

    // Check if form is valid
    if (Object.keys(errors).length === 0) {
      const bookingData = {
        date,
        time,
        guests: parseInt(guests),
        occasion,
        seating,
        firstName,
        lastName,
        email,
        phone,
        specialRequests,
      };
      onSubmit(bookingData);
    }
  };

  const isFormValid = Object.keys(errors).length === 0;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <h2>Reserve a Table</h2>
      <p className="form-subtitle">Fill in the details below to secure your experience.</p>

      <div className="form-grid">
        {/* Date Selector */}
        <div className={`form-field ${touched.date && errors.date ? 'has-error' : ''}`}>
          <label htmlFor="res-date">Choose Date <span className="required-star">*</span></label>
          <input
            type="date"
            id="res-date"
            name="res-date"
            min={todayStr}
            value={date}
            onChange={handleDateChange}
            onBlur={() => handleBlur('date')}
            aria-required="true"
            aria-invalid={touched.date && !!errors.date}
            aria-describedby={touched.date && errors.date ? 'date-error' : undefined}
            required
          />
          {touched.date && errors.date && (
            <span id="date-error" className="error-message" role="alert">
              {errors.date}
            </span>
          )}
        </div>

        {/* Time Selector */}
        <div className={`form-field ${touched.time && errors.time ? 'has-error' : ''}`}>
          <label htmlFor="res-time">Choose Time <span className="required-star">*</span></label>
          <select
            id="res-time"
            name="res-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            onBlur={() => handleBlur('time')}
            aria-required="true"
            aria-invalid={touched.time && !!errors.time}
            aria-describedby={touched.time && errors.time ? 'time-error' : undefined}
            required
          >
            {availableTimes && availableTimes.length > 0 ? (
              availableTimes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))
            ) : (
              <option value="">No times available</option>
            )}
          </select>
          {touched.time && errors.time && (
            <span id="time-error" className="error-message" role="alert">
              {errors.time}
            </span>
          )}
        </div>

        {/* Number of Guests */}
        <div className={`form-field ${touched.guests && errors.guests ? 'has-error' : ''}`}>
          <label htmlFor="guests">Number of Guests <span className="required-star">*</span></label>
          <input
            type="number"
            id="guests"
            name="guests"
            placeholder="1"
            min="1"
            max="10"
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value) || '')}
            onBlur={() => handleBlur('guests')}
            aria-required="true"
            aria-invalid={touched.guests && !!errors.guests}
            aria-describedby={touched.guests && errors.guests ? 'guests-error' : undefined}
            required
          />
          {touched.guests && errors.guests && (
            <span id="guests-error" className="error-message" role="alert">
              {errors.guests}
            </span>
          )}
        </div>

        {/* Occasion */}
        <div className="form-field">
          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
          >
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Engagement">Engagement</option>
            <option value="Other">Other Occasion</option>
          </select>
        </div>

        {/* Seating Preference */}
        <div className="form-field full-width">
          <span className="seating-label">Seating Preference</span>
          <div className="seating-radio-group" role="radiogroup" aria-label="Seating Preference">
            <label className="radio-label">
              <input
                type="radio"
                name="seating"
                value="indoor"
                checked={seating === 'indoor'}
                onChange={() => setSeating('indoor')}
              />
              <span className="custom-radio"></span>
              Standard (Indoor)
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="seating"
                value="window"
                checked={seating === 'window'}
                onChange={() => setSeating('window')}
              />
              <span className="custom-radio"></span>
              Window View
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="seating"
                value="outdoor"
                checked={seating === 'outdoor'}
                onChange={() => setSeating('outdoor')}
              />
              <span className="custom-radio"></span>
              Outdoor Patio
            </label>
          </div>
        </div>

        <div className="form-section-divider full-width">
          <h3>Guest Details</h3>
        </div>

        {/* First Name */}
        <div className={`form-field ${touched.firstName && errors.firstName ? 'has-error' : ''}`}>
          <label htmlFor="first-name">First Name <span className="required-star">*</span></label>
          <input
            type="text"
            id="first-name"
            placeholder="John"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            onBlur={() => handleBlur('firstName')}
            aria-required="true"
            aria-invalid={touched.firstName && !!errors.firstName}
            aria-describedby={touched.firstName && errors.firstName ? 'first-name-error' : undefined}
            required
          />
          {touched.firstName && errors.firstName && (
            <span id="first-name-error" className="error-message" role="alert">
              {errors.firstName}
            </span>
          )}
        </div>

        {/* Last Name */}
        <div className={`form-field ${touched.lastName && errors.lastName ? 'has-error' : ''}`}>
          <label htmlFor="last-name">Last Name <span className="required-star">*</span></label>
          <input
            type="text"
            id="last-name"
            placeholder="Doe"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            onBlur={() => handleBlur('lastName')}
            aria-required="true"
            aria-invalid={touched.lastName && !!errors.lastName}
            aria-describedby={touched.lastName && errors.lastName ? 'last-name-error' : undefined}
            required
          />
          {touched.lastName && errors.lastName && (
            <span id="last-name-error" className="error-message" role="alert">
              {errors.lastName}
            </span>
          )}
        </div>

        {/* Email Address */}
        <div className={`form-field ${touched.email && errors.email ? 'has-error' : ''}`}>
          <label htmlFor="email">Email Address <span className="required-star">*</span></label>
          <input
            type="email"
            id="email"
            placeholder="john.doe@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-required="true"
            aria-invalid={touched.email && !!errors.email}
            aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
            required
          />
          {touched.email && errors.email && (
            <span id="email-error" className="error-message" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* Phone Number */}
        <div className={`form-field ${touched.phone && errors.phone ? 'has-error' : ''}`}>
          <label htmlFor="phone">Phone Number <span className="required-star">*</span></label>
          <input
            type="tel"
            id="phone"
            placeholder="312-555-0190"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => handleBlur('phone')}
            aria-required="true"
            aria-invalid={touched.phone && !!errors.phone}
            aria-describedby={touched.phone && errors.phone ? 'phone-error' : undefined}
            required
          />
          {touched.phone && errors.phone && (
            <span id="phone-error" className="error-message" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        {/* Special Requests */}
        <div className="form-field full-width">
          <label htmlFor="special-requests">Special Requests (Optional)</label>
          <textarea
            id="special-requests"
            rows="3"
            placeholder="Dietary restrictions, high chair for a baby, anniversary surprise details, etc."
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-submit full-width"
        disabled={!isFormValid}
        aria-label="Confirm Table Reservation"
      >
        Make Your Reservation
      </button>
    </form>
  );
}
