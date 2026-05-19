export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      rating: 5,
      name: "Sara L.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      comment: "Absolutely outstanding! The Greek Salad was so fresh, and the service made us feel like family."
    },
    {
      id: 2,
      rating: 5,
      name: "John D.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      comment: "The Bruschetta is out of this world! Perfect crunch and incredibly rich tomato flavor."
    },
    {
      id: 3,
      rating: 4,
      name: "Karli M.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
      comment: "That Lemon Dessert is purely sensational. I came back twice in one week just for a slice!"
    },
    {
      id: 4,
      rating: 5,
      name: "Ramon P.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      comment: "Incredible vibe and authentic Mediterranean recipes. Little Lemon is our new go-to dining spot."
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: rating }, (_, index) => (
      <span key={index} className="star" aria-hidden="true">&#9733;</span>
    ));
  };

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <div className="testimonials-container">
        <h2 id="testimonials-title">What Our Guests Say</h2>
        
        <div className="testimonials-grid">
          {reviews.map((review) => (
            <article className="testimonial-card" key={review.id}>
              <div className="star-rating" aria-label={`Rated ${review.rating} out of 5 stars`}>
                {renderStars(review.rating)}
              </div>
              <div className="reviewer-info">
                <img 
                  src={review.image} 
                  alt={`Portrait of reviewer ${review.name}`} 
                  className="reviewer-avatar" 
                  loading="lazy" 
                />
                <h3>{review.name}</h3>
              </div>
              <p className="testimonial-text">"{review.comment}"</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
