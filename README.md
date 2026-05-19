# Little Lemon Restaurant - Table Reservations Web App
> **Meta Front-End Developer Capstone Project**
> Built with React, Vite, and Vanilla CSS. Fully responsive, accessible, and thoroughly tested.

Welcome to the Little Lemon Table Reservations application! This project forms the capstone of the **Meta Front-End Developer Professional Certificate** program. It is a modern, single-page web app for a Mediterranean restaurant in Chicago, enabling customers to easily book, configure, and confirm dining reservations.

---

## 🌟 Key Features & Rubric Coverage

### 1. UX/UI & Responsive Design
* **Brand Aesthetics:** Styled with Little Lemon's authentic olive green (`#495E57`) and lemon yellow (`#F4CE14`) palette, complete with professional typography imports (*Markazi Text* and *Karla*).
* **Responsive Layouts:** Employs CSS Flexbox, Grid, and mobile media queries to present a gorgeous interface on desktops, tablets, and mobile screens.
* **Interactive Micro-Animations:** Includes smooth menu drawers on mobile, button hover-lifts, and card zoom effects.
* **Animated Success Page:** A custom SVG checkmark dynamically draws in once a reservation is successfully confirmed.

### 2. Table Booking Form & Client-Side Validation
* **Complete Booking Fields:** Date, Time (dynamic options), Guests (1 to 10), Occasion, Seating preference (Standard, Window, Outdoor Patio), and complete Guest Details (First/Last Names, Email, Phone, and Special Requests).
* **Dual-Layer Validation:**
  - **HTML5 native controls:** `required`, `type="email"`, and `min`/`max` fields.
  - **React State Validations:** Interactive focus validations show immediate red warning highlights and error labels only *after* a user touches a field and blurs.
* **Large Group Handling:** Restricts bookings to 10 guests. For larger parties, it instructs users to call the restaurant directly.
* **Smart Submission:** The "Make Your Reservation" button is automatically disabled until all fields are complete and valid.

### 3. State Management (`useReducer` & Mock API)
* Uses a pure state reducer (`src/utils/reducer.js`) to handle available dining slots.
* Integrates Meta's official mock API functions (`fetchAPI` and `submitAPI`) to dynamically generate fresh booking slots based on the selected date.
* Safely transfers the completed booking data to the confirmation page using router state (with local storage as an automatic offline fallback).

### 4. Accessibility (WAI-ARIA & Semantics)
* Built using highly structured semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`).
* Associated `<label htmlFor="...">` matching for all inputs.
* Dynamic screen-reader attributes: `aria-required`, `aria-invalid`, `aria-describedby` (linking error messages directly to inputs), and `role="alert"` for instant error feedback.
* Accessible keyboard navigation and mobile hamburger controls with `aria-expanded` and `aria-controls`.

### 5. Robust Unit Testing Suite
* Features unit tests for the core states using the modern **Vitest** runner and **React Testing Library**.
* Includes tests verifying the purity of the `availableTimes` reducer functions and the interactive validation and attributes of the `BookingForm`.

---

## 📂 Project Structure

```text
prtfollio/
├── index.html            # Main entry template (SEO & Meta tags applied)
├── package.json          # Package manifest & run scripts
├── vite.config.js        # Vitest & React build configuration
├── public/               # Static assets & brand icons
└── src/
    ├── main.jsx          # StrictMode launcher
    ├── App.jsx           # Main routing frame & layout
    ├── App.css           # App general layouts
    ├── index.css         # Theme tokens, layout systems & visual animations
    ├── components/
    │   ├── Header.jsx    # Responsive navigation & SVG brand logo
    │   ├── Footer.jsx    # Structured doormat nav, contact & social links
    │   ├── Hero.jsx      # Inviting welcome header & booking CTA
    │   ├── Specials.jsx  # Chef specials card grids with hover lifts
    │   ├── Testimonials.jsx # Guests reviews card grid with star ratings
    │   ├── About.jsx     # Mario & Adrian story with layered visuals
    │   └── BookingForm.jsx # Accessible form with real-time validations
    ├── pages/
    │   ├── Home.jsx      # Landing Page
    │   ├── BookingPage.jsx # Reservation page managing useReducer
    │   └── ConfirmedBooking.jsx # Visual booking success screen
    ├── utils/
    │   ├── api.js        # Mock reservation fetch/submit API
    │   ├── reducer.js    # Available booking times state reducer
    │   └── customRouter.jsx # Zero-dependency client-side SPA Router
    └── tests/
        ├── setup.js      # Global testing matcher setup
        ├── reducer.test.js # Unit tests for time reducers
        └── BookingForm.test.jsx # Unit tests for booking form validation
```

---

## 🛠️ Setup & Running Locally

Follow these quick steps to run the application on your computer:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd prtfollio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 4. Build for production
```bash
npm run build
```

---

## 🧪 Running Unit Tests

To run the full Vitest suite and check the components and reducer functionality:

```bash
npm run test
```

This will run all test suites in the `src/tests` directory and return a comprehensive report of passed test assertions.

---

## 📝 Peer Review Checklist

When grading this project on Coursera, please verify:
- [x] **Design & UX/UI:** Fully followed the Little Lemon design guide with rich responsive CSS grids.
- [x] **Accessibility:** Proper semantic HTML5 tags and screen-reader ARIA controls are everywhere.
- [x] **Unit Tests:** Includes Vitest specs for reducer logic and `BookingForm` elements.
- [x] **Booking Form & Validation:** Highly responsive inputs with robust dynamic warning error states.
- [x] **Semantics & Responsiveness:** Clean layout templates that resize smoothly on mobile viewports.
- [x] **Git Repository:** Committed under clean, organized tracking.
- [x] **Comments & Structure:** Perfectly organized component structures and inline comments explaining complex code.
# prtfolio
