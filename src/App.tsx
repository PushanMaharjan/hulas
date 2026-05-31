import "./App.css";
import "leaflet/dist/leaflet.css";
import Navbar from "./components/layout/Navbar";
import Category from "./components/ui/Category";
import FeaturedProducts from "./components/ui/FeaturedProducts";
import Hero from "./components/ui/Hero";
import Infographics from "./components/ui/Infographics";
import Legacy from "./components/ui/Legacy";
import MapSection from "./components/ui/Map";
import Testimonials from "./components/ui/Testimonials";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 opacity-[0.04] mix-blend-overlay bg-noise" />
      <Navbar />
      <main>
        <Hero />
        <Legacy />
        <Category />
        <Infographics />
        <FeaturedProducts />
        <MapSection />
        <Testimonials />
        <Footer />
      </main>
    </div>
  );
}

export default App;
