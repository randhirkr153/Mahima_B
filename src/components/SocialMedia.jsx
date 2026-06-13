import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaYoutube, FaUsers, FaVideo, FaHeart } from 'react-icons/fa';

const SocialMedia = () => {
  const instagramUrl = "https://www.instagram.com/mahima.beautyparlor/";
  const youtubeUrl = "https://www.youtube.com/@shineymahima4734";

  // Mock post thumbnails (Instagram grid style)
  const igPosts = [
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=250",
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=250",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=250",
    "https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=250"
  ];

  return (
    <section id="social-media" className="py-20 sm:py-28 relative bg-dark-secondary">
      {/* Glow backgrounds */}
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-rose-gold-950/10 blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full bg-gold-accent/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-rose-gold-400">
            Get Connected
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-light text-white tracking-wide">
            Social Media Buzz
          </h2>
          <div className="h-[2px] w-16 bg-gold-accent mx-auto mt-4" />
          <p className="mt-4 text-sm text-gray-400 font-light leading-relaxed">
            Follow our daily updates, client transformation reels, and behind-the-scenes makeup diaries on Instagram and YouTube.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          
          {/* INSTAGRAM PROFILE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl overflow-hidden border border-rose-gold-400/20 shadow-xl flex flex-col justify-between"
          >
            {/* Header / Brand Color */}
            <div className="h-3 bg-gradient-to-r from-[#8a3ab9] via-[#e95950] to-[#fccc63]" />
            
            <div className="p-8">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="relative p-[3px] rounded-full bg-gradient-to-tr from-[#fccc63] via-[#e95950] to-[#8a3ab9] shadow-md">
                  <div className="h-16 w-16 rounded-full bg-dark-secondary flex items-center justify-center p-[2px] overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=150" 
                      alt="Mahima Beauty Parlor Profile" 
                      className="rounded-full h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="text-left">
                  <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                    mahima.beautyparlor
                    <span className="text-[10px] bg-blue-500 text-white font-bold py-0.5 px-1.5 rounded-full uppercase tracking-wider">verified</span>
                  </h3>
                  <p className="text-xs text-gray-400 font-light mt-0.5">Mahima Beauty Parlour • Bikaner/Jaipur</p>
                </div>
              </div>

              {/* Stats row */}
              <div className="flex justify-around my-6 py-4 border-y border-gray-800/80">
                <div className="text-center">
                  <span className="block text-base font-semibold text-white">450+</span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">Posts</span>
                </div>
                <div className="text-center">
                  <span className="block text-base font-semibold text-white flex items-center justify-center gap-1">
                    <FaUsers className="text-rose-gold-300" size={14} /> 12K+
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">Followers</span>
                </div>
                <div className="text-center">
                  <span className="block text-base font-semibold text-white">850</span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">Following</span>
                </div>
              </div>

              {/* Instagram Feed Mockup */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {igPosts.map((post, idx) => (
                  <div key={idx} className="relative aspect-square rounded-lg overflow-hidden group">
                    <img src={post} alt="Instagram Post" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <FaHeart size={14} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#8a3ab9] via-[#e95950] to-[#fccc63] text-white font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-md hover:brightness-105"
              >
                <FaInstagram size={16} /> Follow on Instagram
              </a>
            </div>
          </motion.div>

          {/* YOUTUBE PROFILE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel rounded-3xl overflow-hidden border border-rose-gold-400/20 shadow-xl flex flex-col justify-between"
          >
            {/* Header / Brand Color */}
            <div className="h-3 bg-red-600" />
            
            <div className="p-8">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-red-600/10 border-2 border-red-600 flex items-center justify-center p-[2px] overflow-hidden shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" 
                    alt="Shiney Mahima YouTube" 
                    className="rounded-full h-full w-full object-cover"
                  />
                </div>

                <div className="text-left">
                  <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                    @shineymahima4734
                  </h3>
                  <p className="text-xs text-gray-400 font-light mt-0.5">Shiney Mahima Official Channel</p>
                </div>
              </div>

              {/* Stats row */}
              <div className="flex justify-around my-6 py-4 border-y border-gray-800/80">
                <div className="text-center">
                  <span className="block text-base font-semibold text-white">120+</span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">Videos</span>
                </div>
                <div className="text-center">
                  <span className="block text-base font-semibold text-white flex items-center justify-center gap-1">
                    <FaUsers className="text-red-500" size={14} /> 5K+
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">Subscribers</span>
                </div>
                <div className="text-center">
                  <span className="block text-base font-semibold text-white flex items-center justify-center gap-1">
                    <FaVideo className="text-rose-gold-300" size={12} /> 150K+
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">Total Views</span>
                </div>
              </div>

              {/* YouTube Video Mockup */}
              <div className="relative aspect-video rounded-xl overflow-hidden mb-6 group border border-gray-800">
                <img 
                  src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=400" 
                  alt="YouTube Makeup Tutorial" 
                  className="h-full w-full object-cover filter brightness-75 group-hover:brightness-90 transition-all" 
                />
                {/* Play Button Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="h-12 w-16 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                    <FaYoutube size={28} />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-left">
                  <p className="text-[11px] text-white font-medium truncate">Rajputi Bridal Makeup Tutorial | Step-by-Step</p>
                  <p className="text-[9px] text-gray-400 font-light mt-0.5">Published by Shiney Mahima</p>
                </div>
              </div>

              {/* Action Button */}
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-md"
              >
                <FaYoutube size={16} /> Subscribe on YouTube
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default SocialMedia;
