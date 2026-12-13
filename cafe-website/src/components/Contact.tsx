import { CAFE } from "../config";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Visit Us</span>
          <h2>Find us & <span className="grad">say hello</span></h2>
        </div>
        <div className="contact-grid">
          <div className="card contact-card">
            <h3>📍 Address</h3>
            <p>{CAFE.address}</p>
            <h3>🕒 Opening Hours</h3>
            {CAFE.hours.map((h) => (
              <p key={h.days}><b>{h.days}</b><br />{h.time}</p>
            ))}
            <h3>📞 Contact</h3>
            <p>
              <a href={`tel:${CAFE.phone.replace(/\s/g, "")}`}>{CAFE.phone}</a><br />
              <a href={`mailto:${CAFE.email}`}>{CAFE.email}</a>
            </p>
          </div>
          <div className="map">
            <iframe
              title="Cafe location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(CAFE.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
