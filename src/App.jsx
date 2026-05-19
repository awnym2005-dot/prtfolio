import { BrowserRouter, Routes, Route } from './utils/customRouter';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import BookingPage from './pages/BookingPage';
import ConfirmedBooking from './pages/ConfirmedBooking';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        {/* Navigation Header */}
        <Header />
        
        {/* Main Content Router */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reservations" element={<BookingPage />} />
          <Route path="/confirmed" element={<ConfirmedBooking />} />
        </Routes>
        
        {/* Site Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
