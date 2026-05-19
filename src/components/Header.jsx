import { useState } from 'react';
import { Link, NavLink } from '../utils/customRouter';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Little Lemon Logo */}
        <Link to="/" className="logo-link" aria-label="Little Lemon Home">
          <svg
            className="logo-svg"
            viewBox="0 0 200 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Little Lemon Logo"
          >
            {/* Lemon Icon */}
            <path
              d="M25 42C33.2843 42 40 35.2843 40 27C40 18.7157 33.2843 12 25 12C16.7157 12 10 18.7157 10 27C10 35.2843 16.7157 42 25 42Z"
              fill="#F4CE14"
            />
            <path
              d="M25 10C26.1046 10 27 10.8954 27 12C27 13.1046 26.1046 14 25 14C23.8954 14 23 13.1046 23 12C23 10.8954 23.8954 10 25 10Z"
              fill="#495E57"
            />
            <path
              d="M25 40C26.1046 40 27 40.8954 27 42C27 43.1046 26.1046 44 25 44C23.8954 44 23 43.1046 23 42C23 40.8954 23.8954 40 25 40Z"
              fill="#495E57"
            />
            <path
              d="M10 27C10 25.8954 10.8954 25 12 25C13.1046 25 14 25.8954 14 27C14 28.1046 13.1046 29 12 29C10.8954 29 10 28.1046 10 27Z"
              fill="#495E57"
            />
            <path
              d="M36 27C36 25.8954 36.8954 25 38 25C39.1046 25 40 25.8954 40 27C40 28.1046 39.1046 29 38 29C36.8954 29 36 28.1046 36 27Z"
              fill="#495E57"
            />
            <path
              d="M25 17C29.4183 17 33 21.4772 33 27C33 32.5228 29.4183 37 25 37"
              stroke="#495E57"
              strokeWidth="2"
            />
            <path
              d="M18 20L21 23M18 34L21 31"
              stroke="#495E57"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M29 12C31.5 7.5 37 6 41 8C43.5 9.25 43.5 12 41.5 13.5C39 15 33 14 29 12Z"
              fill="#495E57"
            />
            {/* Typography */}
            <text
              x="52"
              y="32"
              fontFamily="'Markazi Text', serif"
              fontSize="28"
              fontWeight="bold"
              fill="#495E57"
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
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          className={`hamburger ${isOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label="Toggle Navigation Menu"
          aria-controls="nav-menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Links */}
        <nav
          id="nav-menu"
          className={`nav-links-wrapper ${isOpen ? 'open' : ''}`}
        >
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? 'active-link' : '')}
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>
            </li>
            <li>
              <a href="#about" onClick={() => setIsOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#menu" onClick={() => setIsOpen(false)}>
                Menu
              </a>
            </li>
            <li>
              <NavLink
                to="/reservations"
                className={({ isActive }) => (isActive ? 'active-link' : '')}
                onClick={() => setIsOpen(false)}
              >
                Reservations
              </NavLink>
            </li>
            <li>
              <a href="#order" onClick={() => setIsOpen(false)}>
                Order Online
              </a>
            </li>
            <li>
              <a href="#login" onClick={() => setIsOpen(false)}>
                Login
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
