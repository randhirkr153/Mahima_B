import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden bg-dark-secondary">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-rose-gold-900/10 blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full bg-gold-accent/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Images Section (Left 5 Columns on Large Screens) */}
          <div className="lg:col-span-6 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-md sm:max-w-lg aspect-[4/5] sm:aspect-[3/4]"
            >
              {/* Main Background Image */}
              <div 
                className="absolute inset-0 rounded-2xl bg-cover bg-center shadow-2xl border border-rose-gold-400/20"
                style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800')`,
                }}
              />
              {/* Decorative Frame */}
              <div className="absolute -inset-4 rounded-2xl border border-gold-accent/20 -z-10 translate-x-3 translate-y-3" />
              
              {/* Overlapping Small Badge */}
              <div className="absolute -bottom-6 -right-6 glass-panel rounded-2xl p-6 shadow-xl max-w-[200px] border border-rose-gold-400/30">
                <span className="text-4xl font-serif text-gold-accent font-bold block mb-1">8+</span>
                <span className="text-xs uppercase tracking-widest text-gray-300 font-medium leading-relaxed">
                  Years of Flawless Makeovers
                </span>
              </div>
            </motion.div>
          </div>

          {/* Text Content (Right 6 Columns on Large Screens) */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-rose-gold-400">
                Discover Our Story
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-light text-white tracking-wide">
                Mahima Beauty Parlor
              </h2>
              <div className="h-[2px] w-16 bg-gold-accent mt-4" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 space-y-4 text-gray-300 font-light leading-relaxed"
            >
              <p>
                Nestled in the beautiful cities of <strong className="text-rose-gold-300">Bikaner & Jaipur, Rajasthan</strong>, Mahima Beauty Parlor has been the premier destination for brides and beauty enthusiasts seeking top-tier makeover services.
              </p>
              <p>
                Led by expert stylist and makeup artist Mahima, we specialize in high-definition (HD) and airbrush bridal transformations, engagement glam, and sophisticated party makeovers. We believe in magnifying your natural features rather than masking them.
              </p>
              <p>
                Our philosophy is simple: every individual deserves a customized beauty experience. That’s why we use only high-end, dermatologist-approved luxury international cosmetics (MAC, Huda Beauty, Anastasia Beverly Hills, etc.) to ensure a radiant, weightless, and long-lasting glow.
              </p>
            </motion.div>

            {/* Quick Feature List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 grid grid-cols-2 gap-6"
            >
              <div className="flex items-start gap-3">
                <span className="text-gold-accent text-lg">✦</span>
                <div>
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Premium Brands</h4>
                  <p className="text-xs text-gray-400 font-light mt-1">100% genuine luxury products used.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gold-accent text-lg">✦</span>
                <div>
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Dual Locations</h4>
                  <p className="text-xs text-gray-400 font-light mt-1">Conveniently serving Bikaner & Jaipur.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gold-accent text-lg">✦</span>
                <div>
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Custom Lookbook</h4>
                  <p className="text-xs text-gray-400 font-light mt-1">Tailored consultations for brides.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gold-accent text-lg">✦</span>
                <div>
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Flawless Finish</h4>
                  <p className="text-xs text-gray-400 font-light mt-1">Expert HD/Airbrush camera ready.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
