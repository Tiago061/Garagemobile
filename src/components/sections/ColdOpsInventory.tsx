import React from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Flame, ShieldAlert } from 'lucide-react';

export const ColdOpsInventory: React.FC = () => {
  const { products, openSizeSheet } = useApp();

  // Get best sellers & limited stock items
  const bestSellers = products.filter((p) => p.isBestSeller || p.isLowStock || p.badge === 'BEST SELLER');

  return (
    <section className="py-8 bg-[#172A35] border-t border-[#58788B]/30">
      <div className="max-w-md mx-auto px-4 space-y-4">
        {/* Header */}
        <div className="flex items-end justify-between border-b border-[#58788B]/30 pb-3">
          <div>
            <span className="text-[10px] font-mono text-[#829EAE] uppercase tracking-widest block">
              MAIS VENDIDOS // ESTOQUE CRÍTICO
            </span>
            <h2 className="font-condensed font-bold text-3xl text-[#F7FAFC] uppercase tracking-wider leading-none">
              COLD OPS INVENTORY
            </h2>
          </div>
          <span className="font-mono text-xs text-[#B9D2E1] flex items-center gap-1">
            <Flame className="w-3.5 h-3.5" />
            HIGH DEMAND
          </span>
        </div>

        {/* Swipe Carousel with Peek Hint for next card */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-2 -mr-4 pr-6">
          {bestSellers.map((product) => (
            <div
              key={product.id}
              className="w-52 shrink-0 bg-[#58788B]/10 border border-[#58788B]/30 p-2.5 flex flex-col justify-between group relative active:scale-[0.98] transition-transform"
            >
              {/* Full Body Image Container */}
              <div className="relative w-full h-64 bg-[#B9D2E1] overflow-hidden mb-2">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 mix-blend-multiply contrast-105"
                />

                {/* Badge */}
                <div className="absolute top-2 left-2 bg-[#172A35]/90 backdrop-blur-sm px-2 py-0.5 border border-[#B9D2E1]/30 font-mono text-[9px] text-[#B9D2E1] uppercase font-bold">
                  {product.isLowStock ? (
                    <span className="flex items-center gap-1 text-red-300">
                      <ShieldAlert className="w-3 h-3" /> LOW STOCK ({product.inStockCount})
                    </span>
                  ) : (
                    <span>BEST SELLER</span>
                  )}
                </div>

                {/* Code */}
                <div className="absolute bottom-2 right-2 bg-[#172A35]/80 font-mono text-[9px] text-[#829EAE] px-1.5 py-0.5">
                  {product.code}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-[#829EAE] uppercase block">
                  {product.category}
                </span>
                <h3 className="font-heading font-bold text-xs text-[#F7FAFC] uppercase line-clamp-1 group-hover:text-[#B9D2E1] transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between pt-2 border-t border-[#58788B]/20">
                  <span className="font-mono font-bold text-xs text-[#F7FAFC]">
                    R$ {product.price.toLocaleString('pt-BR')}
                  </span>

                  <button
                    onClick={() => openSizeSheet(product)}
                    className="w-7 h-7 bg-[#B9D2E1] text-[#17242C] flex items-center justify-center font-mono font-bold text-xs hover:bg-[#F2F7F9] active:scale-90 transition-transform"
                    aria-label="Adicionar à sacola"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
