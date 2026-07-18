import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, ShoppingBag, Menu, Snowflake } from 'lucide-react';

export const MobileHeader: React.FC = () => {
  const { cartCount, setIsCartOpen, setIsSearchOpen, setIsFilterOpen } = useApp();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#172A35]/85 backdrop-blur-md border-b border-[#58788B]/30 shadow-lg py-3'
          : 'bg-gradient-to-b from-[#172A35]/90 to-transparent py-4'
      }`}
    >
      <div className="max-w-md mx-auto px-4 flex items-center justify-between pt-safe">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#B9D2E1] flex items-center justify-center text-[#17242C]">
            <Snowflake className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '12s' }} />
          </div>
          <div>
            <h1 className="font-condensed font-bold text-xl tracking-wider text-[#F7FAFC] leading-none uppercase">
              ARCTIC<span className="text-[#B9D2E1]">.</span>SUPPLY
            </h1>
            <span className="block font-mono text-[8px] text-[#829EAE] tracking-widest leading-none uppercase">
              SUBZERO EDITORIAL 26
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          {/* Filter / Menu trigger */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="p-2 text-[#F7FAFC] hover:text-[#B9D2E1] active:scale-90 transition-transform"
            aria-label="Menu de Filtros"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search trigger */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-[#F7FAFC] hover:text-[#B9D2E1] active:scale-90 transition-transform"
            aria-label="Pesquisar"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Cart trigger with counter badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-[#F7FAFC] hover:text-[#B9D2E1] active:scale-90 transition-transform"
            aria-label="Sacola de Compras"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#B9D2E1] text-[#17242C] font-mono font-bold text-[9px] flex items-center justify-center rounded-full animate-pulse shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
