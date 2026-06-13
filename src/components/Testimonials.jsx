import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '../data/testimonialsData';
import { FaChevronLeft, FaChevronRight, FaStar, FaQuoteLeft } from 'react-icons/fa';

const Testimonials = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIdx]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIdx((prevIdx) => 
      prevIdx === 0 ? testimonialsData.length - 1 : prevIdx - 1
    );
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIdx((prevIdx) => 
      prevIdx === testimonialsData.length - 1 ? 0 : prevIdx + 1
    );
  };

  // Slide transition variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 relative bg-dark-primary overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute left-10 bottom-10 w-96 h-96 rounded-full bg-rose-gold-950/10 blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-rose-gold-400">
            Client Stories
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-light text-white tracking-wide">
            Testimonials
          </h2>
          <div className="h-[2px] w-16 bg-gold-accent mx-auto mt-4" />
        </div>

        {/* Carousel Slider */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-center">
          
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 sm:-left-12 p-3 rounded-full bg-dark-secondary hover:bg-rose-gold-900/40 text-gray-400 hover:text-white border border-gray-800 transition-all z-20"
            aria-label="Previous Review"
          >
            <FaChevronLeft size={16} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 sm:-right-12 p-3 rounded-full bg-dark-secondary hover:bg-rose-gold-900/40 text-gray-400 hover:text-white border border-gray-800 transition-all z-20"
            aria-label="Next Review"
          >
            <FaChevronRight size={16} />
          </button>

          {/* Testimonial Panel */}
          <div className="w-full max-w-2xl px-6 sm:px-10">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIdx}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="glass-panel rounded-3xl p-8 sm:p-10 border border-rose-gold-400/10 relative shadow-2xl flex flex-col items-center text-center"
              >
                {/* Quote Icon */}
                <FaQuoteLeft className="text-rose-gold-400/20 text-5xl absolute top-6 left-6" />

                {/* Rating */}
                <div className="flex gap-1.5 mb-6">
                  {[...Array(testimonialsData[currentIdx].rating)].map((_, i) => (
                    <FaStar key={i} className="text-gold-accent" size={16} />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-base sm:text-lg text-gray-200 font-light italic leading-relaxed">
                  "{testimonialsData[currentIdx].text}"
                </p>

                {/* Divider */}
                <div className="w-12 h-[1px] bg-gray-800 my-6" />

                {/* Reviewer Details */}
                <div className="flex items-center gap-4 text-left">
                  <img
                    src={testimonialsData[currentIdx].avatar}
                    alt={testimonialsData[currentIdx].name}
                    className="w-12 h-12 rounded-full object-cover border border-rose-gold-400/30"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                      {testimonialsData[currentIdx].name}
                    </h4>
                    <p className="text-xs text-gray-400 font-light mt-0.5">
                      {testimonialsData[currentIdx].service} • {testimonialsData[currentIdx].location}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Indicators Dots */}
        <div className="flex justify-center gap-2.5 mt-8">
          {testimonialsData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIdx ? 1 : -1);
                setCurrentIdx(idx);
              }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIdx === idx
                  ? 'w-6 bg-rose-gold-400'
                  : 'w-2.5 bg-gray-800 hover:bg-gray-700'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
