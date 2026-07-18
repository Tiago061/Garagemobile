import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Check } from 'lucide-react';

export const FilterBottomSheet: React.FC = () => {
  const { isFilterOpen, setIsFilterOpen, activeCategoryFilter, setActiveCategoryFilter } = useApp();

  if (!isFilterOpen) return null;

  const categories = ['TODAS', 'Jaquetas', 'Moletons', 'Calças', 'Camisetas', 'Acessórios'];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-0" onClick={() => setIsFilterOpen(false)} />

      <div className="relative w-full max-w-md bg-[#172A35] border-t border-[#B9D2E1]/30 p-5 shadow-2xl z-10 pb-safe">
        <div className="w-12 h-1 bg-[#829EAE]/40 mx-auto mb-4" />

        <div className="flex items-center justify-between pb-3 border-b border-[#58788B]/30 mb-4">
          <span className="font-heading font-bold text-base uppercase text-[#F7FAFC]">
            FILTRAR COLEÇÃO
          </span>
          <button onClick={() => setIsFilterOpen(false)} className="text-[#829EAE]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <span className="block text-[10px] font-mono text-[#829EAE] uppercase tracking-widest">
            CATEGORIAS DE PEÇAS
          </span>

          <div className="space-y-2">
            {categories.map((cat) => {
              const isSelected = cat === 'TODAS' ? activeCategoryFilter === null : activeCategoryFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategoryFilter(cat === 'TODAS' ? null : cat);
                  }}
                  className={`w-full p-3 font-mono text-xs uppercase flex items-center justify-between border transition-all ${
                    isSelected
                      ? 'border-[#B9D2E1] bg-[#B9D2E1]/10 text-[#B9D2E1]'
                      : 'border-[#58788B]/30 text-[#F7FAFC] bg-[#58788B]/10'
                  }`}
                >
                  <span>{cat}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#B9D2E1]" />}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => setIsFilterOpen(false)}
          className="w-full py-4 bg-[#B9D2E1] text-[#17242C] font-mono font-bold text-xs uppercase tracking-widest"
        >
          APLICAR FILTROS
        </button>
      </div>
    </div>
  );
};
