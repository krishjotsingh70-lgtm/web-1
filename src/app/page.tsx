import LoadingScreen from '../components/LoadingScreen';
import CustomCursor from '../components/CustomCursor';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Skills from '../components/Skills';
import Services from '../components/Services';
import WorkSlideshow from '../components/WorkSlideshow';
import FeaturedReel from '../components/FeaturedReel';
import WeddingReelsSection from '../components/WeddingReelsSection';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-purple-600 selection:text-white">
      {/* Loading Screen Preloader */}
      <LoadingScreen />

      {/* Interactive Glowing Custom Cursor */}
      <CustomCursor />

      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Infinite Software & Skill Ticker */}
      <Marquee />

      {/* About Section */}
      <About />

      {/* Skills & Tools Section */}
      <Skills />

      {/* Services Section */}
      <Services />

      {/* MY Work Automatic Slideshow Section */}
      <WorkSlideshow />

      {/* Featured Instagram Reel Video Showcase Section */}
      <FeaturedReel />

      {/* Wedding Reels Video Showcase Section */}
      <WeddingReelsSection />

      {/* Portfolio Gallery Section */}
      <Portfolio />

      {/* Testimonials Section ("What Clients Say") */}
      <Testimonials />

      {/* Frequently Asked Questions Section */}
      <FAQ />

      {/* Contact Form Section */}
      <Contact />

      {/* Footer Section */}
      <Footer />
    </main>
  );
}
