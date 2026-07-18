import React from 'react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';
import { Heart, Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isFavorite, toggleFavorite, openSizeSheet } = useApp();
  const favorite = isFavorite(product.id);

  return (
    <div className="group relative bg-[#172A35] border border-[#58788B]/30 flex flex-col justify-between overflow-hidden transition-all duration-200 active:scale-[0.99]">
      {/* Upper Graphic Badge & Favorite Icon */}
      <div className="relative w-full aspect-[3/4] bg-[#B9D2E1] overflow-hidden">
        {/* Editorial Cutout Photography */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 mix-blend-multiply contrast-105 brightness-95"
          loading="lazy"
        />

        {/* Technical Corner Marking */}
        <div className="absolute top-0 left-0 bg-[#172A35] text-[#F7FAFC] font-mono text-[9px] px-2 py-0.5 tracking-widest uppercase border-r border-b border-[#58788B]/40">
          {product.code.split('-')[0]}
        </div>

        {/* Badge Indicator */}
        {product.badge && (
          <div className="absolute bottom-2 left-2 bg-[#172A35]/90 backdrop-blur-sm text-[#B9D2E1] text-[9px] font-mono font-bold tracking-widest px-2 py-0.5 uppercase border border-[#B9D2E1]/30">
            {product.badge}
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className="absolute top-2 right-2 w-8 h-8 bg-[#172A35]/80 backdrop-blur-md border border-[#58788B]/40 flex items-center justify-center text-[#F7FAFC] active:scale-90 transition-transform"
          aria-label="Favoritar"
        >
          <Heart className={`w-4 h-4 ${favorite ? 'fill-[#B9D2E1] text-[#B9D2E1]' : 'text-[#F7FAFC]'}`} />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-3 flex flex-col justify-between flex-grow bg-[#172A35]">
        <div>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#829EAE] uppercase tracking-wider mb-1">
            <span>{product.category}</span>
            <span>{product.season}</span>
          </div>

          <h3 className="font-heading font-bold text-sm text-[#F7FAFC] tracking-tight line-clamp-1 uppercase group-hover:text-[#B9D2E1] transition-colors">
            {product.name}
          </h3>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.map((c, i) => (
              <span
                key={i}
                className="w-2.5 h-2.5 rounded-full border border-white/20"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
            <span className="text-[9px] font-mono text-[#829EAE] ml-1">
              {product.colors.length} {product.colors.length > 1 ? 'CORES' : 'COR'}
            </span>
          </div>
        </div>

        {/* Price & Quick Add Button */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#58788B]/20">
          <div>
            <span className="font-mono font-bold text-sm text-[#F7FAFC]">
              R$ {product.price.toLocaleString('pt-BR')}
            </span>
            {product.originalPrice && (
              <span className="block text-[10px] font-mono text-[#829EAE] line-through">
                R$ {product.originalPrice.toLocaleString('pt-BR')}
              </span>
            )}
          </div>

          <button
            onClick={() => openSizeSheet(product)}
            className="w-8 h-8 bg-[#58788B] hover:bg-[#294F66] text-[#F7FAFC] flex items-center justify-center border border-[#B9D2E1]/30 active:scale-95 transition-all"
            aria-label="Adicionar tamanho"
          >
            <Plus className="w-4 h-4 text-[#F7FAFC]" />
          </button>
        </div>
      </div>
    </div>
  );
};
