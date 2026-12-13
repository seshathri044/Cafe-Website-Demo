export type Category = "Coffee" | "Snacks" | "Meals" | "Desserts";

export interface MenuItem {
  name: string;
  desc: string;
  price: number;
  category: Category;
  image: string;
  tag?: string;
}

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&h=600&q=80`;

export const categories: Category[] = ["Coffee", "Snacks", "Meals", "Desserts"];

export const menu: MenuItem[] = [
  { name: "Signature Cappuccino", desc: "Double-shot espresso, silky steamed milk and latte art.", price: 160, category: "Coffee", image: u("photo-1495474472287-4d71bcdd2085"), tag: "Bestseller" },
  { name: "Cold Brew", desc: "Slow steeped for 18 hours. Smooth, bold and refreshing.", price: 190, category: "Coffee", image: u("photo-1461023058943-07fcbe16d735") },
  { name: "Caramel Latte", desc: "Creamy latte with house-made caramel drizzle.", price: 180, category: "Coffee", image: u("photo-1509042239860-f550ce710b93") },
  { name: "Butter Croissant", desc: "Flaky, golden and baked fresh every morning.", price: 120, category: "Snacks", image: u("photo-1555507036-ab1f4038808a"), tag: "Fresh" },
  { name: "Loaded Sandwich", desc: "Grilled veggies, cheese and herb mayo on toasted sourdough.", price: 220, category: "Snacks", image: u("photo-1528735602780-2552fd46c7af") },
  { name: "Peri Peri Fries", desc: "Crispy fries tossed in spicy peri peri seasoning.", price: 150, category: "Snacks", image: u("photo-1573080496219-bb080dd4f877") },
  { name: "Creamy Pasta", desc: "Penne in rich white sauce with garlic and herbs.", price: 280, category: "Meals", image: u("photo-1621996346565-e3dbc646d9a9"), tag: "Chef's Pick" },
  { name: "Avocado Toast Bowl", desc: "Smashed avocado, poached egg and seeds on rustic bread.", price: 260, category: "Meals", image: u("photo-1525351484163-7529414344d8") },
  { name: "Grilled Chicken Burger", desc: "Juicy grilled chicken, lettuce and house sauce in a brioche bun.", price: 290, category: "Meals", image: u("photo-1568901346375-23c9450c58cd") },
  { name: "Chocolate Brownie", desc: "Warm, fudgy brownie served with vanilla ice cream.", price: 170, category: "Desserts", image: u("photo-1606313564200-e75d5e30476c"), tag: "Loved" },
  { name: "Red Velvet Slice", desc: "Soft red velvet layers with cream cheese frosting.", price: 190, category: "Desserts", image: u("photo-1578985545062-69928b1d9587") },
  { name: "Blueberry Cheesecake", desc: "Baked cheesecake on a buttery base with blueberry compote.", price: 210, category: "Desserts", image: u("photo-1533134242443-d4fd215305ad") },
];

export const gallery = [
  { src: u("photo-1554118811-1e0d58224f24"), alt: "Cosy cafe interior with warm lighting" },
  { src: u("photo-1495474472287-4d71bcdd2085"), alt: "Coffee with latte art" },
  { src: u("photo-1442512595331-e89e73853f31"), alt: "Barista preparing coffee" },
  { src: u("photo-1578985545062-69928b1d9587"), alt: "Freshly baked cake" },
  { src: u("photo-1559925393-8be0ec4767c8"), alt: "Cafe seating area" },
  { src: u("photo-1517248135467-4c7edcad34c4"), alt: "Cafe ambience" },
];

export const reviews = [
  { name: "Priya S.", text: "The best cappuccino in the city and the staff are so friendly. My weekend spot now!", stars: 5 },
  { name: "Arjun K.", text: "Loved the pasta and brownie. Fresh food, great portions and a beautiful ambience.", stars: 5 },
  { name: "Meena R.", text: "Booked a small birthday party here. Everything was handled perfectly. Highly recommended!", stars: 5 },
];

export const qualityPoints = [
  { icon: "🌱", title: "Ethically Sourced Beans", text: "We buy single-origin beans directly from small farms and roast them in small batches for peak aroma." },
  { icon: "🥐", title: "Baked Fresh Daily", text: "Breads, croissants and cakes are made in our kitchen every morning. Nothing is reheated from yesterday." },
  { icon: "🧼", title: "Hygiene First", text: "Daily sanitised kitchen, gloved preparation and food-safe packaging, so every bite is safe." },
  { icon: "🥬", title: "Fresh Local Ingredients", text: "Vegetables, dairy and herbs come from trusted local suppliers, delivered fresh each day." },
];
