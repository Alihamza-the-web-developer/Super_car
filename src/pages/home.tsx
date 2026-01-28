import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Services from "../components/services";
import Fleet from "../components/fleet";
import CarRates from "../components/car-rates";
import About from "../components/about";
import TestimonialsCarousel from "../components/testimonials-carousel-fixed";
import Footer from "../components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Fleet />
      <CarRates />
      <About />
      <TestimonialsCarousel />
      <Footer />
    </div>
  );
}
