export default function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-container">
        <div className="about-content">
          <h2 id="about-title">Little Lemon</h2>
          <h3>Chicago</h3>
          <p>
            Little Lemon is a charming neighborhood bistro that serves simple food and outstanding cocktails in a lively but casual environment. The restaurant features a locally sourced menu with daily specials.
          </p>
          <p>
            Owners Mario and Adrian, who immigrated from the Mediterranean region, combine their rich culinary heritage with contemporary cooking techniques. Over the years, they have remained dedicated to maintaining a warm, welcoming atmosphere while serving exquisite, fresh dishes derived from cherished family recipes.
          </p>
        </div>
        <div className="about-images">
          <div className="image-wrapper img-one">
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&h=450&q=80" 
              alt="Co-founders Mario and Adrian preparing a dish in the Little Lemon kitchen"
              className="about-image"
              loading="lazy"
            />
          </div>
          <div className="image-wrapper img-two">
            <img 
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=400&h=450&q=80" 
              alt="Warm, vibrant interior dining area of Little Lemon Chicago"
              className="about-image"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
