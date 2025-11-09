import React from "react";
import "./home.css";

export default function App() {
  return (
    <div className="app-container">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <button>Reserve a Table</button>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop"
            alt="Restaurant interior"
          />
        </div>
      </section>

      {/* SPECIALS SECTION */}
      <section className="specials">
        <div className="specials-header">
          <h2>This Week's Specials!</h2>
          <button>Online Menu</button>
        </div>

        <div className="specials-grid">
          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop"
              alt="Greek Salad"
            />
            <div className="card-content">
              <div className="card-header">
                <h3>Greek Salad</h3>
                <span>$12.99</span>
              </div>
              <p>
                The famous greek salad of crispy lettuce, peppers, olives, and
                our Chicago style feta cheese.
              </p>
              <a href="#order">Order a delivery 🚗</a>
            </div>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop"
              alt="Bruschetta"
            />
            <div className="card-content">
              <div className="card-header">
                <h3>Bruschetta</h3>
                <span>$7.99</span>
              </div>
              <p>
                Our Bruschetta is made from grilled bread smeared with garlic
                and seasoned with salt and olive oil.
              </p>
              <a href="#order">Order a delivery 🚗</a>
            </div>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop"
              alt="Lemon Dessert"
            />
            <div className="card-content">
              <div className="card-header">
                <h3>Lemon Dessert</h3>
                <span>$5.99</span>
              </div>
              <p>
                This comes straight from grandma's recipe book, every ingredient
                is as authentic as can be.
              </p>
              <a href="#order">Order a delivery 🚗</a>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials">
        <h2>Testimonials</h2>
        <div className="testimonial-grid">
          {["Sarah M.", "John D.", "Emily R.", "Michael B."].map((name, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h4>{name}</h4>
              <p>
                "The best Mediterranean food in Chicago! The atmosphere is cozy
                and the staff is incredibly friendly."
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">
        <div className="about-text">
          <h2>Little Lemon</h2>
          <h3>Chicago</h3>
          <p>
            Little Lemon is a charming neighborhood bistro that serves simple
            food and classic cocktails in a lively but casual environment.
            <br />
            <br />
            Based in Chicago, Illinois, Little Lemon is owned by two Italian
            brothers, Mario and Adrian, who moved to the United States to pursue
            their shared dream of owning a restaurant.
          </p>
        </div>

        <div className="about-images">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop"
            alt="Chefs Mario and Adrian"
            className="img-back"
          />
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop"
            alt="Restaurant atmosphere"
            className="img-front"
          />
        </div>
      </section>
    </div>
  );
}
