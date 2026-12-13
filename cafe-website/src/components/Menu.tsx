import { useState } from "react";
import { categories, menu, type Category } from "../data";
import Img from "./Img";

const emoji: Record<Category, string> = { Coffee: "☕", Snacks: "🥪", Meals: "🍝", Desserts: "🍰" };

export default function Menu() {
  const [active, setActive] = useState<Category>("Coffee");
  const items = menu.filter((m) => m.category === active);

  return (
    <section id="menu" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our Menu</span>
          <h2>Food made with <span className="grad">care & flavour</span></h2>
          <p>Everything is prepared fresh in our kitchen. Prices are in ₹ and include taxes.</p>
        </div>
        <div className="tabs" role="tablist">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={active === c} className={`tab ${active === c ? "active" : ""}`} onClick={() => setActive(c)}>
              {emoji[c]} {c}
            </button>
          ))}
        </div>
        <div className="grid-3">
          {items.map((m) => (
            <article key={m.name} className="card menu-card">
              <div className="card-img">
                <Img src={m.image} alt={m.name} fallback={emoji[m.category]} />
                {m.tag && <span className="badge">{m.tag}</span>}
              </div>
              <div className="card-body">
                <div className="row">
                  <h3>{m.name}</h3>
                  <span className="price">₹{m.price}</span>
                </div>
                <p>{m.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="center"><a href="#order" className="btn btn-primary">Order Your Favourites</a></div>
      </div>
    </section>
  );
}
