import { CAFE } from "../config";
import Img from "./Img";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="pill">☕ Now open · Fresh every day</span>
          <h1>
            Good Coffee,<br />
            <span className="grad">Great Moments.</span>
          </h1>
          <p>{CAFE.tagline} Pull up a chair, take a sip, and let the day slow down.</p>
          <div className="hero-actions">
            <a href="#order" className="btn btn-primary">Place an Order</a>
            <a href="#menu" className="btn btn-outline">View Menu</a>
          </div>
          <div className="stats">
            <div><strong>12k+</strong><span>Happy guests</span></div>
            <div><strong>40+</strong><span>Items on menu</span></div>
            <div><strong>4.9★</strong><span>Average rating</span></div>
          </div>
        </div>
        <div className="hero-img-wrap">
          <Img
            className="hero-img"
            eager
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&h=1100&q=85"
            alt="Cup of cappuccino with latte art"
          />
          <div className="float-card">🔥 <b>Today's special</b><br />Caramel Latte · ₹180</div>
        </div>
      </div>
    </section>
  );
}
