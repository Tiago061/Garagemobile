import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../ui/ProductCard';
import { SkeletonGrid } from '../ui/SkeletonLoader';
import { SlidersHorizontal, ArrowUpRight } from 'lucide-react';

export const NewCollectionGrid: React.FC = () => {
  const { products, activeTab, isLoading, setIsFilterOpen, activeCategoryFilter } = useApp();

  // Filter products according to active tab and active category
  let filtered = products.filter((p) => {
    if (activeCategoryFilter && p.category !== activeCategoryFilter) return false;

    if (activeTab === 'NEW DROP') return p.isNew || p.badge === 'NEW DROP';
    if (activeTab === 'BEST SELLERS') return p.isBestSeller || p.badge === 'BEST SELLER';
    if (activeTab === 'LIMITED EDITION') return p.isLowStock || p.badge === 'LIMITED';
    return true;
  });

  if (filtered.length === 0) {
    filtered = products;
  }

  return (
    <section id="section-new-collection" className="py-8 bg-[#172A35] relative">
      <div className="max-w-md mx-auto px-4 space-y-4">
        {/* Section Title Header */}
        <div className="flex items-end justify-between border-b border-[#58788B]/30 pb-3">
          <div>
            <span className="text-[10px] font-mono text-[#829EAE] uppercase tracking-widest block">
              INVENTÁRIO ATIVO // {activeTab}
            </span>
            <h2 className="font-condensed font-bold text-3xl text-[#F7FAFC] uppercase tracking-wider leading-none">
              NEW COLLECTION
            </h2>
            <p className="font-sans text-[11px] text-[#829EAE] mt-1">
              {filtered.length} Peças exclusivas preparadas para o frio extremo.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="px-2.5 py-1.5 bg-[#58788B]/20 border border-[#58788B]/40 text-[10px] font-mono text-[#F7FAFC] uppercase flex items-center gap-1 hover:border-[#B9D2E1] transition-colors"
            >
              <SlidersHorizontal className="w-3 h-3 text-[#B9D2E1]" />
              <span>FILTROS</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tag Indicator if selected */}
        {activeCategoryFilter && (
          <div className="flex items-center justify-between bg-[#58788B]/20 px-3 py-1.5 font-mono text-[10px] text-[#B9D2E1]">
            <span>CATEGORIA SELECIONADA: <strong>{activeCategoryFilter}</strong></span>
            <button onClick={() => setIsFilterOpen(true)} className="underline">
              ALTERAR
            </button>
          </div>
        )}

        {/* 2-Column Grid */}
        {isLoading ? (
          <SkeletonGrid />
        ) : (
          <div className="grid grid-cols-2 gap-3 pt-2">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="pt-4 text-center">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="w-full py-3 bg-[#58788B]/20 border border-[#58788B]/40 text-[#F7FAFC] font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:border-[#B9D2E1] transition-colors"
          >
            <span>VER TODOS OS {products.length} PRODUTOS</span>
            <ArrowUpRight className="w-4 h-4 text-[#B9D2E1]" />
          </button>
        </div>
      </div>
    </section>
  );
};
