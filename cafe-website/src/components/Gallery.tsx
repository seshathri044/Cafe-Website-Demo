import { gallery } from "../data";
import Img from "./Img";

export default function Gallery() {
  return (
    <section id="gallery" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Gallery</span>
          <h2>A peek inside <span className="grad">our cafe</span></h2>
        </div>
        <div className="gallery">
          {gallery.map((g) => (
            <div key={g.alt} className="gallery-item">
              <Img src={g.src} alt={g.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
