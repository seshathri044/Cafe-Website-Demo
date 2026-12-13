import { reviews } from "../data";

export default function Reviews() {
  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Testimonials</span>
          <h2>Loved by our <span className="grad">guests</span></h2>
        </div>
        <div className="grid-3">
          {reviews.map((r) => (
            <div key={r.name} className="card review">
              <div className="stars">{"★".repeat(r.stars)}</div>
              <p>“{r.text}”</p>
              <strong>{r.name}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
