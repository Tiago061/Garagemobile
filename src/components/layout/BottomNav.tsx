import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, Search, Grid, Heart, ShoppingBag } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const {
    cartCount,
    favorites,
    setIsCartOpen,
    setIsSearchOpen,
    setIsFilterOpen,
  } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#172A35]/90 backdrop-blur-md border-t border-[#58788B]/30 pb-safe shadow-dark-glow">
      <div className="max-w-md mx-auto grid grid-cols-5 h-14 items-center">
        {/* Início */}
        <button
          onClick={scrollToTop}
          className="flex flex-col items-center justify-center h-full min-h-[44px] text-[#B9D2E1] active:scale-95 transition-transform"
        >
          <Home className="w-5 h-5" />
          <span className="text-[9px] font-mono tracking-wider uppercase mt-0.5 font-bold">INÍCIO</span>
        </button>

        {/* Buscar */}
        <button
          onClick={() => setIsSearchOpen(true)}
          className="flex flex-col items-center justify-center h-full min-h-[44px] text-[#829EAE] hover:text-[#F7FAFC] active:scale-95 transition-transform"
        >
          <Search className="w-5 h-5" />
          <span className="text-[9px] font-mono tracking-wider uppercase mt-0.5">BUSCAR</span>
        </button>

        {/* Categorias */}
        <button
          onClick={() => {
            scrollToSection('section-categories');
            setIsFilterOpen(true);
          }}
          className="flex flex-col items-center justify-center h-full min-h-[44px] text-[#829EAE] hover:text-[#F7FAFC] active:scale-95 transition-transform"
        >
          <Grid className="w-5 h-5" />
          <span className="text-[9px] font-mono tracking-wider uppercase mt-0.5">CATEGORIAS</span>
        </button>

        {/* Favoritos */}
        <button
          onClick={() => scrollToSection('section-new-collection')}
          className="relative flex flex-col items-center justify-center h-full min-h-[44px] text-[#829EAE] hover:text-[#F7FAFC] active:scale-95 transition-transform"
        >
          <Heart className="w-5 h-5" />
          {favorites.length > 0 && (
            <span className="absolute top-1.5 right-4 w-2 h-2 bg-[#B9D2E1] rounded-full" />
          )}
          <span className="text-[9px] font-mono tracking-wider uppercase mt-0.5">FAVORITOS</span>
        </button>

        {/* Sacola */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center h-full min-h-[44px] text-[#829EAE] hover:text-[#F7FAFC] active:scale-95 transition-transform"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-4 w-4 h-4 bg-[#B9D2E1] text-[#17242C] font-mono text-[9px] font-bold flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
          <span className="text-[9px] font-mono tracking-wider uppercase mt-0.5">SACOLA</span>
        </button>
      </div>
    </nav>
  );
};
