import React from 'react';
import logoImg from '../assets/logo.png';

const Logo = ({ className = "h-12 w-12", showText = true }) => {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* Circle logo thumbnail using the user's provided logo image */}
      <div className={`relative rounded-full overflow-hidden border-2 border-rose-gold-400/40 shadow-[0_0_10px_rgba(183,110,121,0.2)] ${className}`}>
        <img
          src={logoImg}
          alt="Mahima Beauty Parlour"
          className="h-full w-full object-cover scale-110"
        />
      </div>
      
      {showText && (
        <div className="flex flex-col justify-center text-left">
          <span className="font-cursive text-2xl sm:text-3xl leading-none text-rose-gold-300 text-glow-rose tracking-wider">
            Mahima
          </span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-gold-accent font-semibold leading-none mt-1">
            Beauty Parlour
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
