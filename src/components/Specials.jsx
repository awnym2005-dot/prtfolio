export default function Specials() {
  const specialDishes = [
    {
      id: 1,
      title: "Greek Salad",
      price: "$12.99",
      description: "The famous Greek salad of crispy lettuce, peppers, olives, and our signature Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 2,
      title: "Bruschetta",
      price: "$5.99",
      description: "Our Bruschetta is made from freshly grilled sourdough bread that has been generously smeared with garlic and seasoned with salt, olive oil, vine-ripened tomatoes, and fresh basil.",
      image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 3,
      title: "Lemon Dessert",
      price: "$5.00",
      description: "Straight from grandmother's legendary recipe book, every last ingredient of this creamy, tart lemon pie is locally sourced and as authentic as can be imagined.",
      image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=500&q=80",
    }
  ];

  return (
    <section className="specials-section" id="menu" aria-labelledby="specials-title">
      <div className="specials-header">
        <h2 id="specials-title">This Week's Specials!</h2>
        <button 
          className="btn btn-secondary" 
          aria-label="View our full online menu"
        >
          Online Menu
        </button>
      </div>

      <div className="specials-grid">
        {specialDishes.map((dish) => (
          <article className="special-card" key={dish.id}>
            <div className="card-image-wrapper">
              <img src={dish.image} alt={dish.title} className="card-image" loading="lazy" />
            </div>
            <div className="card-content">
              <div className="card-title-price">
                <h3>{dish.title}</h3>
                <span className="price-tag">{dish.price}</span>
              </div>
              <p className="card-description">{dish.description}</p>
              <button 
                className="btn-order-delivery" 
                aria-label={`Order a delivery for ${dish.title}`}
              >
                Order a delivery
                <svg
                  className="delivery-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                  <path d="M12 17.5V14H8.5L12 9.5V5.5M12 5.5h4l2 4h-6M12 5.5L8.5 9.5H4" />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
