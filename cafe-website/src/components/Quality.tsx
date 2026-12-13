import { qualityPoints } from "../data";

export default function Quality() {
  return (
    <section id="quality" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Why Choose Us</span>
          <h2>Quality you can <span className="grad">taste</span></h2>
          <p>From bean to cup and farm to plate, we never compromise on what goes into your food.</p>
        </div>
        <div className="grid-4">
          {qualityPoints.map((q) => (
            <div key={q.title} className="card quality-card">
              <div className="q-icon">{q.icon}</div>
              <h3>{q.title}</h3>
              <p>{q.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
