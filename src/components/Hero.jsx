import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const handleScrollTo = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Image with Dark & Rose Overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=1920')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-primary/95 via-dark-primary/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-primary/20 to-dark-primary" />
      
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-rose-gold-600/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gold-accent/5 blur-3xl" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
        <div className="max-w-3xl">
          {/* Animated luxury sub-headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="h-[1px] w-8 bg-gold-accent" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-gold-accent">
              Welcome to Mahima Beauty Parlor
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-7xl font-serif font-light text-white leading-tight tracking-wide"
          >
            Enhancing Your <span className="font-cursive text-5xl sm:text-6xl md:text-8xl text-rose-gold-300 block sm:inline">Natural Beauty</span> with Professional Makeup Services
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-6 text-base sm:text-lg text-gray-300 font-light max-w-2xl leading-relaxed"
          >
            Experience premium, bespoke makeup artistry tailored for brides, engagements, and party events. Serving clients with excellence in Bikaner and Jaipur, Rajasthan.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="mt-10 flex flex-wrap gap-4 sm:gap-6"
          >
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-gold-400 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-600 text-white font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 transform hover:scale-[1.03] shadow-lg shadow-rose-gold-500/20 active:scale-[0.98]"
            >
              Book Now
            </button>
            <button
              onClick={() => handleScrollTo('services')}
              className="px-8 py-4 rounded-full border border-gray-400 hover:border-gold-accent hover:text-gold-accent text-white font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Our Services
            </button>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div 
        animate={{
          y: [0, 8, 0],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        onClick={() => handleScrollTo('about')}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer flex flex-col items-center gap-1 z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-light">Scroll Down</span>
        <div className="w-[18px] h-[30px] rounded-full border border-gray-400 flex justify-center p-[4px]">
          <div className="w-[4px] h-[6px] rounded-full bg-rose-gold-400" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
