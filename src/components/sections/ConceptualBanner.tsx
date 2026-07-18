import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ConceptualBanner: React.FC = () => {
  const { products, openSizeSheet } = useApp();

  const featuredProduct = products[2] || products[0]; // Polar Black Tech Jacket

  return (
    <section className="my-10 bg-[#17242C] text-[#F7FAFC] border-y border-[#58788B]/40 relative overflow-hidden py-12">
      {/* Background Noise & Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

      <div className="max-w-md mx-auto px-5 relative z-10 space-y-8">
        {/* Top Campaign Code Header */}
        <div className="flex justify-between items-center font-mono text-[9px] text-[#829EAE] tracking-widest uppercase border-b border-[#58788B]/30 pb-2">
          <span>CAMPAIGN CODE: CPG-2026-QUIET</span>
          <span>YEAR: 2026</span>
        </div>

        {/* Asymmetric Typography Slogan #1 */}
        <div className="space-y-1">
          <p className="font-mono text-[10px] text-[#B9D2E1] uppercase tracking-widest">
            SUBZERO MANIFESTO // 01
          </p>
          <h3 className="font-condensed font-bold text-4xl text-[#F7FAFC] uppercase tracking-tight leading-none">
            WHEN THE COLD HITS,<br />
            <span className="text-[#58788B] text-5xl">EVERYTHING ELSE</span><br />
            <span className="text-[#B9D2E1]">GOES QUIET.</span>
          </h3>
        </div>

        {/* Floating Jacket Photography with Shadow */}
        <div className="relative my-6 flex items-center justify-center py-4">
          <div className="absolute w-56 h-56 bg-[#58788B]/20 rounded-full blur-2xl pointer-events-none" />
          <img
            src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=900"
            alt="Floating Polar Black Tech Jacket"
            className="w-64 h-72 object-cover bg-[#B9D2E1] border border-[#B9D2E1]/40 shadow-2xl transform hover:scale-105 transition-transform duration-500 filter contrast-110 brightness-90"
          />

          {/* Floating Price Badge */}
          <div className="absolute bottom-2 right-4 bg-[#172A35]/95 backdrop-blur-md border border-[#B9D2E1]/40 p-2 font-mono text-[10px]">
            <span className="block text-[#829EAE]">PREÇO PEÇA</span>
            <span className="font-bold text-[#F7FAFC]">R$ {featuredProduct.price.toLocaleString('pt-BR')}</span>
          </div>
        </div>

        {/* Asymmetric Typography Slogan #2 */}
        <div className="space-y-1 text-right">
          <p className="font-mono text-[10px] text-[#829EAE] uppercase tracking-widest">
            SUBZERO MANIFESTO // 02
          </p>
          <h3 className="font-condensed font-bold text-3xl text-[#F2F7F9] uppercase tracking-tight leading-none">
            YOU DON’T FEEL COLD.<br />
            <span className="text-[#B9D2E1] text-4xl font-extrabold">YOU FEEL LESS.</span>
          </h3>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={() => openSizeSheet(featuredProduct)}
            className="w-full py-3.5 bg-[#58788B]/30 border border-[#B9D2E1]/40 text-[#F7FAFC] font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#B9D2E1] hover:text-[#17242C] transition-colors"
          >
            <span>CONHECER A PEÇA [{featuredProduct.name}]</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
