import React from 'react';
import Logo from './Logo';
import { FaInstagram, FaYoutube, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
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
    <footer className="bg-dark-secondary border-t border-gray-900 pt-16 pb-8 relative z-10 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-gray-800/80">
          
          {/* Logo & Description (5 Columns) */}
          <div className="md:col-span-5 space-y-4">
            <Logo className="h-14" showText={true} />
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-sm pt-2">
              Mahima Beauty Parlor specializes in custom luxury bridal, engagement, and party makeovers. We enhance your natural features to make your memorable moments shine.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="https://www.instagram.com/mahima.beautyparlor/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-dark-primary hover:bg-rose-gold-400 hover:text-white text-gray-400 flex items-center justify-center transition-all border border-gray-800"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://www.youtube.com/@shineymahima4734"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-dark-primary hover:bg-red-600 hover:text-white text-gray-400 flex items-center justify-center transition-all border border-gray-800"
                aria-label="YouTube"
              >
                <FaYoutube size={18} />
              </a>
              <a
                href="https://wa.me/919938997796"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-dark-primary hover:bg-emerald-600 hover:text-white text-gray-400 flex items-center justify-center transition-all border border-gray-800"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links (3 Columns) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2.5">
              {['Home', 'About', 'Services', 'Gallery', 'Testimonials'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    onClick={(e) => handleScrollTo(e, link.toLowerCase().replace(' ', '-'))}
                    className="text-sm text-gray-400 hover:text-rose-gold-300 font-light transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours & Locations (4 Columns) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest">Locations & Hours</h4>
            <div className="space-y-3 text-sm text-gray-400 font-light">
              <p>
                <strong className="text-white font-medium">Bikaner Branch:</strong> Sardul Ganj, Bikaner, Rajasthan.
              </p>
              <p>
                <strong className="text-white font-medium">Jaipur Branch:</strong> Lal Kothi, Tonk Road, Jaipur, Rajasthan.
              </p>
              <p className="pt-2">
                <span className="block text-xs uppercase tracking-wider text-gray-500 font-semibold">Timing</span>
                Open Daily: 10:00 AM - 08:00 PM
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-light">
          <p>© {currentYear} Mahima Beauty Parlour. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
