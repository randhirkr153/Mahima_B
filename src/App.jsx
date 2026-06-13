import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import SocialMedia from './components/SocialMedia';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800); // 1.8s load screen duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader />}
      </AnimatePresence>

      {!loading && (
        <div className="bg-dark-primary text-white min-h-screen relative flex flex-col font-sans antialiased overflow-x-hidden">
          
          {/* Header Navigation */}
          <Navbar />

          {/* Main Content Sections */}
          <main className="flex-1">
            <Hero />
            <About />
            <Services />
            <Gallery />
            <SocialMedia />
            <Testimonials />
            <Contact />
          </main>

          {/* Footer Section */}
          <Footer />

          {/* Floating Widget & Scroll Action */}
          <FloatingButtons />
        </div>
      )}
    </>
  );
}

export default App;
