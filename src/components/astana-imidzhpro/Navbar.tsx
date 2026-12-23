import React, { useState, useEffect, useRef } from 'react';
import { IMIDZHPRO_CONFIG } from '@/src/config/astanaImidzhpro';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const ImidzhproNavbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (currentScrollY <= 60) {
            setIsVisible(true);
          } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
            setIsVisible(false);
          } else if (currentScrollY < lastScrollY.current) {
            setIsVisible(true);
          }

          lastScrollY.current = currentScrollY;
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-2 sm:top-3 z-50 w-full px-3 sm:px-6 pointer-events-none transition-all duration-300 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-7xl mx-auto rounded-[24px] sm:rounded-full bg-white/90 backdrop-blur-xl border border-white/90 shadow-xl shadow-emerald-950/8 px-4 sm:px-7 py-2.5 sm:py-3 flex items-center justify-between pointer-events-auto transition-all duration-300">
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center group focus:outline-none">
            <img
              src={IMIDZHPRO_CONFIG.logoDarkSrc}
              alt={IMIDZHPRO_CONFIG.clinicFullName}
              className="h-11 sm:h-13 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </a>
          <div className="hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A2B1D]/85">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
            <span>{IMIDZHPRO_CONFIG.city}</span>
          </div>
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={onOpenBooking}
            className="h-9 sm:h-10 px-4 sm:px-5 rounded-full text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-[#0E6244] to-[#14835A] hover:from-[#0B5037] hover:to-[#10704D] active:scale-95 transition-all shadow-md shadow-emerald-900/25 inline-flex items-center justify-center cursor-pointer"
          >
            Записаться
          </button>
        </div>
      </div>
    </header>
  );
};
