import React from 'react';
import { MOCK_CATEGORIES } from '../../mock/mockData';
import { useApp } from '../../context/AppContext';
import { ArrowUpRight } from 'lucide-react';

export const CategorySection: React.FC = () => {
  const { setActiveCategoryFilter } = useApp();

  const handleCategoryClick = (catName: string) => {
    setActiveCategoryFilter(catName);
    const el = document.getElementById('section-new-collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="section-categories" className="py-8 bg-[#172A35]">
      <div className="max-w-md mx-auto px-4 space-y-4">
        {/* Title Header */}
        <div className="border-b border-[#58788B]/30 pb-3 flex items-end justify-between">
          <div>
            <span className="text-[10px] font-mono text-[#829EAE] uppercase tracking-widest block">
              DEPARTAMENTOS // INVENTÁRIO
            </span>
            <h2 className="font-condensed font-bold text-3xl text-[#F7FAFC] uppercase tracking-wider leading-none">
              SHOP BY CATEGORY
            </h2>
          </div>
          <span className="font-mono text-xs text-[#B9D2E1]">05 CATEGORIAS</span>
        </div>

        {/* Categories Horizontal Swipe Carousel */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
          {MOCK_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.name)}
              className="w-44 shrink-0 bg-[#58788B]/20 border border-[#58788B]/40 group relative overflow-hidden cursor-pointer active:scale-95 transition-all flex flex-col justify-between h-56 p-3"
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-70 group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#172A35] via-[#172A35]/30 to-transparent" />

              {/* Upper Item Count Badge */}
              <div className="relative z-10 flex justify-between items-center">
                <span className="bg-[#172A35]/80 backdrop-blur-sm font-mono text-[9px] text-[#B9D2E1] px-2 py-0.5 border border-[#B9D2E1]/30 uppercase">
                  {cat.itemCount} PEÇAS
                </span>
                <div className="w-7 h-7 bg-[#B9D2E1] text-[#17242C] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom Category Title */}
              <div className="relative z-10">
                <h3 className="font-condensed font-bold text-2xl text-[#F7FAFC] uppercase tracking-wider group-hover:text-[#B9D2E1] transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[9px] font-mono text-[#829EAE] uppercase block tracking-widest">
                  EXPLORAR CATEGORIA ↗
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
