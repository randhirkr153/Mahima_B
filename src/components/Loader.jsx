import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-primary"
    >
      <div className="relative flex flex-col items-center">
        {/* Pulsing glow background rings */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute h-40 w-40 rounded-full bg-rose-gold-400 blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative"
        >
          <Logo className="h-28" showText={true} />
        </motion.div>

        {/* Loading text with animated letter spacing */}
        <motion.p
          animate={{
            opacity: [0.3, 1, 0.3],
            letterSpacing: ["0.2em", "0.3em", "0.2em"]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="mt-8 text-[11px] uppercase tracking-[0.25em] text-gold-accent font-light"
        >
          Enhancing Your Natural Beauty
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Loader;
