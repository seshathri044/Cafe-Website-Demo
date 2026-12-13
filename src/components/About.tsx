import { CAFE } from "../config";
import Img from "./Img";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-imgs">
          <Img className="about-img a1" src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&h=1100&q=80" alt="Inside the cafe" />
          <Img className="about-img a2" src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=700&h=700&q=80" alt="Barista at work" />
        </div>
        <div>
          <span className="eyebrow">Our Story</span>
          <h2>A cosy corner built on <span className="grad">love for coffee</span></h2>
          <p>
            {CAFE.name} started with a simple idea: serve honest, delicious food and coffee in a
            place that feels like home. We roast our beans in small batches, bake every morning,
            and cook every dish to order, so what reaches your table is always fresh.
          </p>
          <p>
            Whether you are catching up with friends, working on your laptop, or celebrating a
            birthday, there is a seat for you. We also take bulk orders, corporate events and party bookings.
          </p>
          <ul className="ticks">
            <li>Freshly roasted specialty coffee</li>
            <li>Vegetarian and non-vegetarian options</li>
            <li>Free Wi-Fi, comfortable seating and family friendly</li>
            <li>Party, birthday and corporate bookings</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
