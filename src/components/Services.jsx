import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { servicesData } from '../data/servicesData';
import { FaCheckCircle } from 'react-icons/fa';

const Services = () => {
  const [activeTab, setActiveTab] = useState('bridal');

  const handleScrollToContact = () => {
    const element = document.getElementById('contact');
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
    <section id="services" className="py-20 sm:py-28 relative bg-dark-primary">
      {/* Background Gradients */}
      <div className="absolute left-1/4 top-1/3 w-96 h-96 rounded-full bg-rose-gold-900/5 blur-3xl" />
      <div className="absolute right-1/4 bottom-1/3 w-96 h-96 rounded-full bg-gold-accent/5 blur-3xl" />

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
              Luxury Offerings
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-light text-white tracking-wide">
              Services & Packages
            </h2>
            <div className="h-[2px] w-16 bg-gold-accent mx-auto mt-4" />
            <p className="mt-4 text-sm text-gray-400 font-light leading-relaxed">
              Explore our customized beauty packages designed for every festive occasion. All makeovers use high-end international product ranges.
            </p>
          </motion.div>
        </div>

        {/* Tab Navigation buttons */}
        <div className="flex justify-center mb-12 sm:mb-16">
          <div className="flex border-b border-gray-800 w-full max-w-lg justify-around">
            {servicesData.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`pb-4 px-4 text-xs sm:text-sm uppercase tracking-widest font-medium transition-all relative ${
                  activeTab === category.id
                    ? 'text-rose-gold-300 font-semibold'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {category.title}
                {activeTab === category.id && (
                  <motion.div
                    layoutId="servicesActiveTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-accent"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Services Showcase Cards */}
        <AnimatePresence mode="wait">
          {servicesData.map((category) => {
            if (category.id !== activeTab) return null;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
              >
                {category.packages.map((pkg, idx) => (
                  <div
                    key={idx}
                    className={`relative rounded-3xl p-8 lg:p-10 transition-all duration-500 overflow-hidden flex flex-col justify-between ${
                      pkg.popular
                        ? 'bg-gradient-to-br from-dark-secondary to-[#22171A] border-2 border-rose-gold-400/50 shadow-2xl shadow-rose-gold-900/10'
                        : 'bg-dark-secondary/60 border border-gray-800/80 shadow-lg'
                    } group hover:border-gold-accent/40`}
                  >
                    {/* Popular Badge */}
                    {pkg.popular && (
                      <span className="absolute top-4 right-4 bg-gradient-to-r from-gold-accent to-gold-hover text-black font-semibold text-[9px] uppercase tracking-widest py-1 px-3.5 rounded-full shadow-md">
                        Popular Choice
                      </span>
                    )}

                    <div>
                      {/* Package Title & Price */}
                      <div className="flex flex-col gap-2">
                        <span className="text-xs uppercase tracking-widest text-gold-accent font-medium">
                          {category.title}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-serif text-white font-light group-hover:text-rose-gold-300 transition-colors">
                          {pkg.name}
                        </h3>
                        <div className="flex items-baseline mt-4 mb-6">
                          <span className="text-3xl sm:text-4xl font-serif font-semibold text-rose-gold-300">
                            {pkg.price}
                          </span>
                          <span className="text-xs text-gray-500 font-light ml-2">/ event session</span>
                        </div>
                      </div>

                      {/* Package Features */}
                      <ul className="space-y-3.5 border-t border-gray-800/80 pt-6">
                        {pkg.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300 font-light">
                            <FaCheckCircle className="text-rose-gold-400 h-4 w-4 mt-0.5 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Book Package CTA */}
                    <div className="mt-10">
                      <button
                        onClick={handleScrollToContact}
                        className={`w-full py-3 sm:py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                          pkg.popular
                            ? 'bg-gradient-to-r from-rose-gold-400 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-600 text-white shadow-md'
                            : 'border border-rose-gold-400/40 text-rose-gold-300 hover:bg-rose-gold-400 hover:text-white'
                        }`}
                      >
                        Book Package
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 sm:mt-24 glass-panel rounded-3xl p-8 text-center border border-rose-gold-400/10 max-w-4xl mx-auto"
        >
          <h3 className="text-lg sm:text-xl font-serif font-light text-white">Need a customized makeover package?</h3>
          <p className="text-sm text-gray-400 font-light mt-2 max-w-xl mx-auto">
            We provide custom packages for bridal sister makeovers, destination weddings, and group party events. Get in touch with us for a free quote.
          </p>
          <button
            onClick={handleScrollToContact}
            className="mt-6 px-8 py-3 rounded-full bg-transparent border border-gold-accent hover:bg-gold-accent hover:text-black text-gold-accent font-semibold text-xs uppercase tracking-widest transition-all duration-300"
          >
            Customize Now
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
