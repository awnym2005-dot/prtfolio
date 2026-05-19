import { Link } from '../utils/customRouter';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Logo and Tagline */}
        <div className="footer-brand">
          <svg
            className="footer-logo-svg"
            viewBox="0 0 200 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Little Lemon Logo"
          >
            <path
              d="M25 42C33.2843 42 40 35.2843 40 27C40 18.7157 33.2843 12 25 12C16.7157 12 10 18.7157 10 27C10 35.2843 16.7157 42 25 42Z"
              fill="#F4CE14"
            />
            <path
              d="M25 17C29.4183 17 33 21.4772 33 27C33 32.5228 29.4183 37 25 37"
              stroke="#EDEFEE"
              strokeWidth="2"
            />
            <text
              x="52"
              y="32"
              fontFamily="'Markazi Text', serif"
              fontSize="28"
              fontWeight="bold"
              fill="#FFFFFF"
            >
              LITTLE LEMON
            </text>
            <text
              x="53"
              y="47"
              fontFamily="'Karla', sans-serif"
              fontSize="12"
              letterSpacing="2"
              fontWeight="600"
              fill="#F4CE14"
            >
              CHICAGO
            </text>
          </svg>
          <p className="footer-tagline">
            We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
          </p>
        </div>

        {/* Doormat Navigation */}
        <nav className="footer-nav" aria-label="Footer navigation">
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><Link to="/reservations">Reservations</Link></li>
            <li><a href="#order">Order Online</a></li>
            <li><a href="#login">Login</a></li>
          </ul>
        </nav>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <address>
            <p>123 Lemon Tree Lane,</p>
            <p>Chicago, IL 60611</p>
            <p className="footer-phone"><a href="tel:+13125550190">(312) 555-0190</a></p>
            <p className="footer-email"><a href="mailto:info@littlelemon.com">info@littlelemon.com</a></p>
          </address>
        </div>

        {/* Social Media Links */}
        <div className="footer-social">
          <h3>Connect</h3>
          <ul>
            <li>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with us on Facebook"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on X"
              >
                X (formerly Twitter)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}
