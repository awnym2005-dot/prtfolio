import { Link } from '../utils/customRouter';

export default function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-container">
        <div className="hero-content">
          <h1 id="hero-title">Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist. 
            Come experience the vibrant flavors of the Mediterranean right in the heart of Chicago.
          </p>
          <Link 
            to="/reservations" 
            className="btn btn-primary" 
            role="button"
            aria-label="Reserve a table at Little Lemon"
          >
            Reserve a Table
          </Link>
        </div>
        <div className="hero-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80" 
            alt="Delicious Mediterranean culinary spread at Little Lemon"
            className="hero-image"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
