import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Reviews />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
