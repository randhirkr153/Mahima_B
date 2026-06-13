import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaChevronUp } from 'react-icons/fa';

const FloatingButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const whatsappUrl = "https://wa.me/919938997796?text=Hi%20Mahima%20Beauty%20Parlor,%20I'd%20like%20to%20book%20a%20makeup%20session.";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      
      {/* WhatsApp Button (Always Visible) */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="h-14 w-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-xl hover:shadow-emerald-500/20 transition-all border border-emerald-400/20 group relative"
        aria-label="Contact WhatsApp"
      >
        <FaWhatsapp size={28} />
        {/* Tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 glass-panel border border-emerald-500/20 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-emerald-400 uppercase tracking-widest pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md">
          Chat with Us
        </span>
      </motion.a>

      {/* Scroll to Top Button (Conditional) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={handleScrollToTop}
            initial={{ scale: 0, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 15 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="h-12 w-12 rounded-full bg-dark-secondary hover:bg-rose-gold-900/40 text-gray-400 hover:text-white flex items-center justify-center shadow-xl border border-gray-800 transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <FaChevronUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
};

export default FloatingButtons;
