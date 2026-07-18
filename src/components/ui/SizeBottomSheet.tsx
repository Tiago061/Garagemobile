import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductSize } from '../../types';
import { X, ArrowUpRight, ShieldCheck, Thermometer } from 'lucide-react';

export const SizeBottomSheet: React.FC = () => {
  const { selectedProductForSize, closeSizeSheet, addToCart } = useApp();
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  if (!selectedProductForSize) return null;

  const product = selectedProductForSize;
  const activeColor = product.colors[selectedColorIndex] || product.colors[0];

  const handleConfirm = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize, activeColor.name);
    setSelectedSize(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop overlay */}
      <div className="absolute inset-0" onClick={closeSizeSheet} />

      {/* Sheet Modal */}
      <div className="relative w-full max-w-md bg-[#172A35] border-t border-[#B9D2E1]/30 p-5 shadow-2xl z-10 rounded-t-none pb-safe">
        {/* Top Drag Handle */}
        <div className="w-12 h-1 bg-[#829EAE]/40 mx-auto mb-4" />

        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b border-[#58788B]/30">
          <div className="flex gap-3">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-16 h-20 object-cover bg-[#B9D2E1] border border-[#58788B]/40"
            />
            <div>
              <span className="text-[10px] font-mono text-[#829EAE] tracking-widest uppercase">
                {product.code} // {product.season}
              </span>
              <h4 className="font-heading font-bold text-base text-[#F7FAFC] uppercase line-clamp-1">
                {product.name}
              </h4>
              <p className="font-mono text-sm font-bold text-[#B9D2E1] mt-0.5">
                R$ {product.price.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>
          <button
            onClick={closeSizeSheet}
            className="p-1 text-[#829EAE] hover:text-[#F7FAFC]"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Color Selection */}
        <div className="my-4">
          <span className="block text-[10px] font-mono text-[#829EAE] uppercase tracking-widest mb-2">
            COR: <strong className="text-[#F7FAFC]">{activeColor.name}</strong>
          </span>
          <div className="flex items-center gap-2">
            {product.colors.map((c, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedColorIndex(idx)}
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedColorIndex === idx ? 'border-[#B9D2E1] scale-110' : 'border-transparent opacity-70'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        {/* Size Selection Grid */}
        <div className="my-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-[#829EAE] uppercase tracking-widest">
              SELECIONE O TAMANHO
            </span>
            <span className="text-[10px] font-mono text-[#B9D2E1] underline cursor-pointer">
              GUIA DE MEDIDAS
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {['S', 'M', 'L', 'XL', 'XXL'].map((size) => {
              const available = product.sizes.includes(size as ProductSize);
              const isSelected = selectedSize === size;

              return (
                <button
                  key={size}
                  disabled={!available}
                  onClick={() => setSelectedSize(size as ProductSize)}
                  className={`py-3 font-mono font-bold text-xs uppercase border transition-all ${
                    !available
                      ? 'border-[#58788B]/20 text-[#829EAE]/30 cursor-not-allowed line-through bg-black/20'
                      : isSelected
                      ? 'border-[#B9D2E1] bg-[#B9D2E1] text-[#17242C]'
                      : 'border-[#58788B]/40 text-[#F7FAFC] bg-[#58788B]/10 active:scale-95'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Tech Specs */}
        <div className="bg-[#58788B]/15 border border-[#58788B]/30 p-2.5 my-4 flex items-center justify-between text-[10px] font-mono text-[#829EAE]">
          <div className="flex items-center gap-1.5">
            <Thermometer className="w-3.5 h-3.5 text-[#B9D2E1]" />
            <span>ISOLAMENTO: {product.specs.temperatureRange}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B9D2E1]" />
            <span>FIT: {product.specs.fit}</span>
          </div>
        </div>

        {/* Add Button */}
        <button
          disabled={!selectedSize}
          onClick={handleConfirm}
          className={`w-full py-4 text-xs font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-2 btn-geometric transition-all ${
            selectedSize
              ? 'bg-[#B9D2E1] text-[#17242C] hover:bg-[#F2F7F9]'
              : 'bg-[#58788B]/30 text-[#829EAE] cursor-not-allowed border border-[#58788B]/40'
          }`}
        >
          <span>{selectedSize ? `ADICIONAR SELEÇÃO [${selectedSize}]` : 'ESCOLHA UM TAMANHO'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
