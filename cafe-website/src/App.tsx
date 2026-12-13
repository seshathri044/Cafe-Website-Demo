import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Quality from "./components/Quality";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import OrderForm from "./components/OrderForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Quality />
        <Gallery />
        <Reviews />
        <OrderForm />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
