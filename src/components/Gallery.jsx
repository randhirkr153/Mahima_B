import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData, beforeAfterData } from '../data/galleryData';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  
  // Before-After Slider State
  const [sliderPosition, setSliderPosition] = useState(50); // percentage
  const [isSliding, setIsSliding] = useState(false);
  const containerRef = useRef(null);

  const filteredGallery = selectedCategory === 'all'
    ? galleryData
    : galleryData.filter(item => item.category === selectedCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prevIndex) => 
      prevIndex === 0 ? filteredGallery.length - 1 : prevIndex - 1
    );
  };

  const showNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prevIndex) => 
      prevIndex === filteredGallery.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Handle Before/After sliding interaction
  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e) => {
    if (!isSliding) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isSliding) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 relative bg-dark-secondary">
      {/* Decorative Glow */}
      <div className="absolute right-0 top-1/3 w-96 h-96 rounded-full bg-rose-gold-900/5 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-rose-gold-400">
              Our Masterpieces
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-light text-white tracking-wide">
              Portfolio & Makeovers
            </h2>
            <div className="h-[2px] w-16 bg-gold-accent mx-auto mt-4" />
            <p className="mt-4 text-sm text-gray-400 font-light leading-relaxed">
              Witness the artistry of custom makeovers. View our categories of Bridal makeup, Reception styling, and Ring ceremony glam.
            </p>
          </motion.div>
        </div>

        {/* --- BEFORE/AFTER INTERACTIVE SLIDER --- */}
        <div className="mb-24">
          <h3 className="text-xl sm:text-2xl font-serif font-light text-center text-white mb-8">
            Interactive Transformations
          </h3>
          <div className="flex justify-center">
            <div 
              ref={containerRef}
              className="relative w-full max-w-2xl aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-rose-gold-400/20 select-none cursor-ew-resize"
              onMouseDown={() => setIsSliding(true)}
              onMouseUp={() => setIsSliding(false)}
              onMouseLeave={() => setIsSliding(false)}
              onMouseMove={handleMouseMove}
              onTouchStart={() => setIsSliding(true)}
              onTouchEnd={() => setIsSliding(false)}
              onTouchMove={handleTouchMove}
            >
              {/* After Image (Full width background) */}
              <img 
                src={beforeAfterData[0].after} 
                alt="After Makeover" 
                className="absolute inset-0 w-full h-full object-cover"
                draggable="false"
              />
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-gold-accent tracking-widest">
                AFTER
              </div>

              {/* Before Image (Width based on slider position) */}
              <div 
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img 
                  src={beforeAfterData[0].before} 
                  alt="Before Makeover" 
                  className="absolute inset-0 object-cover"
                  style={{ 
                    width: containerRef.current ? containerRef.current.getBoundingClientRect().width : '100%',
                    height: containerRef.current ? containerRef.current.getBoundingClientRect().height : '100%',
                    maxWidth: 'none'
                  }}
                  draggable="false"
                />
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-gray-300 tracking-widest">
                  BEFORE
                </div>
              </div>

              {/* Divider Line & Drag Handle */}
              <div 
                className="absolute inset-y-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-black shadow-lg flex items-center justify-center border-2 border-rose-gold-400 font-bold text-sm">
                  ↔
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-gray-500 font-light mt-4">
            Drag or swipe the divider to reveal the makeover transformation.
          </p>
        </div>

        {/* --- PORTFOLIO CATEGORY TABS --- */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10">
          {['all', 'bridal', 'reception', 'ring_ceremony'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-rose-gold-400 text-white shadow-lg shadow-rose-gold-400/20'
                  : 'bg-dark-primary/60 border border-gray-800/80 text-gray-400 hover:text-white'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* --- GRID GALLERY --- */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-dark-primary border border-gray-900 shadow-md cursor-pointer"
                onClick={() => openLightbox(idx)}
              >
                {/* Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6" />

                {/* Expand Icon */}
                <div className="absolute top-4 right-4 h-10 w-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaExpand size={14} className="text-rose-gold-300" />
                </div>

                {/* Title & Desc */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400 opacity-0 group-hover:opacity-100 flex flex-col gap-1 text-left">
                  <span className="text-[10px] uppercase tracking-widest text-gold-accent font-semibold">
                    {item.category.replace('_', ' ')}
                  </span>
                  <h4 className="text-lg font-serif text-white font-light">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-300 font-light line-clamp-2 mt-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- LIGHTBOX MODAL --- */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/98 backdrop-blur-md flex flex-col items-center justify-center p-4"
              onClick={closeLightbox}
            >
              {/* Close Button */}
              <button 
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-55"
              >
                <FaTimes size={20} />
              </button>

              {/* Prev Button */}
              <button
                onClick={showPrev}
                className="absolute left-6 top-1/2 transform -translate-y-1/2 p-4 rounded-full bg-white/5 hover:bg-white/15 text-white transition-all z-55"
              >
                <FaChevronLeft size={22} />
              </button>

              {/* Next Button */}
              <button
                onClick={showNext}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 p-4 rounded-full bg-white/5 hover:bg-white/15 text-white transition-all z-55"
              >
                <FaChevronRight size={22} />
              </button>

              {/* Image & Text Container */}
              <div 
                className="relative max-w-4xl max-h-[85vh] w-full flex flex-col justify-center items-center gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Lighbox Image */}
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={filteredGallery[lightboxIndex].image}
                  alt={filteredGallery[lightboxIndex].title}
                  className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/5"
                />

                {/* Details Footer */}
                <div className="text-center text-white max-w-xl px-4">
                  <span className="text-[10px] uppercase tracking-widest text-gold-accent font-semibold">
                    {filteredGallery[lightboxIndex].category.replace('_', ' ')}
                  </span>
                  <h4 className="text-lg sm:text-xl font-serif font-light mt-1">
                    {filteredGallery[lightboxIndex].title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-400 font-light mt-1.5">
                    {filteredGallery[lightboxIndex].description}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Gallery;
