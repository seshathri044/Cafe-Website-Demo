import { CAFE } from "../config";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="logo light">☕ <span>{CAFE.name}</span></div>
            <p>{CAFE.tagline}</p>
          </div>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#menu">Menu</a>
            <a href="#order">Order</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-links">
            <a href={CAFE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={CAFE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
        <div className="copy">© {new Date().getFullYear()} {CAFE.name}. All rights reserved.</div>
      </footer>
      <a
        className="wa-float"
        href={`https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent("Hi! I would like to know more about your cafe.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        💬
      </a>
    </>
  );
}
