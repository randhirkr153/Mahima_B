import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaInstagram, FaYoutube, FaMapMarkerAlt, FaEnvelope, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const phone = "+91 9938997796";
  const whatsappUrl = `https://wa.me/919938997796?text=Hi%20Mahima%20Beauty%20Parlor,%20I'd%20like%20to%20book%20a%20makeup%20session.`;
  const instagramUrl = "https://www.instagram.com/mahima.beautyparlor/";
  const youtubeUrl = "https://www.youtube.com/@shineymahima4734";

  // Branch Toggle State
  const [activeBranch, setActiveBranch] = useState('jaipur');

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'bridal',
    date: '',
    branch: 'jaipur',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API request
    setTimeout(() => {
      setFormSubmitted(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'bridal',
        date: '',
        branch: 'jaipur',
        message: ''
      });
      // Clear message after 5 seconds
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 800);
  };

  // Branch Location Data
  const branchLocations = {
    jaipur: {
      address: "M-4, Lal Kothi Scheme, Tonk Road, Jaipur, Rajasthan - 302015",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113912.75678235252!2d75.71764264627192!3d26.847167664872295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db6123992b8d3%3A0x6b7cf4cbcfbbd5!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1718274000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1718274000000"
    },
    bikaner: {
      address: "1-A, Sardul Ganj, Near Rani Bazar, Bikaner, Rajasthan - 342001",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56356.559388383834!2d73.2847249118029!3d28.016584288075775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393fdd8e24bbb3e9%3A0xe541e21b777a83d7!2sBikaner%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1718274100000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1718274100000"
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative bg-dark-primary overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-1/4 top-1/4 w-96 h-96 rounded-full bg-rose-gold-900/5 blur-3xl" />
      <div className="absolute right-1/4 bottom-1/4 w-96 h-96 rounded-full bg-gold-accent/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-rose-gold-400">
            Get In Touch
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-light text-white tracking-wide">
            Book An Appointment
          </h2>
          <div className="h-[2px] w-16 bg-gold-accent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Contact details & Map (5 Columns) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel rounded-3xl p-8 border border-rose-gold-400/10 space-y-6"
            >
              <h3 className="text-xl font-serif text-white font-light">Contact Info</h3>
              
              {/* Call Link */}
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-rose-gold-900/20 border border-rose-gold-400/20 flex items-center justify-center text-rose-gold-300">
                  <FaPhoneAlt size={16} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-gray-500 font-medium">Call Us</span>
                  <a href={`tel:${phone}`} className="text-base font-semibold text-white hover:text-rose-gold-300 transition-colors">
                    {phone}
                  </a>
                </div>
              </div>

              {/* Email (Mock placeholder) */}
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-rose-gold-900/20 border border-rose-gold-400/20 flex items-center justify-center text-rose-gold-300">
                  <FaEnvelope size={16} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-gray-500 font-medium">Email Us</span>
                  <a href="mailto:info@mahimabeautyparlor.com" className="text-base font-semibold text-white hover:text-rose-gold-300 transition-colors">
                    info@mahimabeautyparlor.com
                  </a>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-transform active:scale-95"
                >
                  <FaWhatsapp size={14} /> WhatsApp
                </a>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 rounded-full bg-gradient-to-r from-[#8a3ab9] to-[#e95950] text-white font-semibold text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-transform active:scale-95"
                >
                  <FaInstagram size={14} /> Instagram
                </a>
              </div>
            </motion.div>

            {/* Google Map Section with Tabs */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-panel rounded-3xl p-6 border border-rose-gold-400/10 space-y-4"
            >
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <h3 className="text-base font-serif text-white font-light flex items-center gap-2">
                  <FaMapMarkerAlt className="text-gold-accent" size={14} /> Salon Locations
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveBranch('jaipur')}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all ${
                      activeBranch === 'jaipur'
                        ? 'bg-rose-gold-400 text-white'
                        : 'bg-dark-primary text-gray-400 hover:text-white'
                    }`}
                  >
                    Jaipur
                  </button>
                  <button
                    onClick={() => setActiveBranch('bikaner')}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all ${
                      activeBranch === 'bikaner'
                        ? 'bg-rose-gold-400 text-white'
                        : 'bg-dark-primary text-gray-400 hover:text-white'
                    }`}
                  >
                    Bikaner
                  </button>
                </div>
              </div>

              <p className="text-xs text-gray-400 font-light leading-relaxed">
                {branchLocations[activeBranch].address}
              </p>

              {/* Map Iframe */}
              <div className="h-48 w-full rounded-2xl overflow-hidden border border-gray-800 shadow-inner">
                <iframe
                  title="Mahima Beauty Parlour Location"
                  src={branchLocations[activeBranch].mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(30%) contrast(90%)" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Booking Form (7 Columns) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel rounded-3xl p-8 sm:p-10 border border-rose-gold-400/10 text-left"
            >
              <h3 className="text-xl font-serif text-white font-light mb-6">Send a Booking Enquiry</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter name"
                      className="w-full bg-dark-primary/60 border border-gray-800 focus:border-rose-gold-400/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all placeholder:text-gray-600"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Mobile Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                      className="w-full bg-dark-primary/60 border border-gray-800 focus:border-rose-gold-400/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all placeholder:text-gray-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Email (Optional)</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter email address"
                      className="w-full bg-dark-primary/60 border border-gray-800 focus:border-rose-gold-400/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all placeholder:text-gray-600"
                    />
                  </div>

                  {/* Booking Date */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="date" className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Preferred Date</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-dark-primary/60 border border-gray-800 focus:border-rose-gold-400/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Select Service */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="service" className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Select Service</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full bg-dark-primary/60 border border-gray-800 focus:border-rose-gold-400/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all"
                    >
                      <option value="bridal">Bridal Makeup</option>
                      <option value="engagement">Engagement Makeup</option>
                      <option value="party">Party Makeup</option>
                      <option value="other">Custom Package</option>
                    </select>
                  </div>

                  {/* Select Branch */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="branch" className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Preferred Branch</label>
                    <select
                      id="branch"
                      name="branch"
                      value={formData.branch}
                      onChange={handleInputChange}
                      className="w-full bg-dark-primary/60 border border-gray-800 focus:border-rose-gold-400/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all"
                    >
                      <option value="jaipur">Jaipur (Rajasthan)</option>
                      <option value="bikaner">Bikaner (Rajasthan)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Custom Requirements / Notes</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your preferences, outfit color, hair length, etc."
                    className="w-full bg-dark-primary/60 border border-gray-800 focus:border-rose-gold-400/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all placeholder:text-gray-600 resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 mt-2 rounded-full bg-gradient-to-r from-rose-gold-400 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-600 text-white font-semibold text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-lg shadow-rose-gold-500/20"
                >
                  <FaPaperPlane size={12} /> Send Booking Enquiry
                </button>

                {/* Submission Success Alert */}
                <AnimatePresence>
                  {formSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-4 p-4 rounded-xl bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm text-center"
                    >
                      Thank you! Your enquiry has been sent. We will call you back shortly.
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
