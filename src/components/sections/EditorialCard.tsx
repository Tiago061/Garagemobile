import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { MOCK_META } from '../../mock/mockData';

export const EditorialCard: React.FC = () => {
  return (
    <section className="my-6 max-w-md mx-auto px-4">
      <div className="relative bg-gradient-to-br from-[#58788B] via-[#294F66] to-[#172A35] border border-[#B9D2E1]/40 overflow-hidden shadow-dark-glow p-6 text-[#F7FAFC] flex flex-col justify-between min-h-[360px]">
        {/* Abstract Background Typography Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 font-condensed font-extrabold text-[120px] text-white leading-none select-none tracking-tighter">
          AURORA
        </div>

        {/* Model Photography Overlay */}
        <div className="absolute right-0 bottom-0 top-0 w-2/3 pointer-events-none overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=900"
            alt="Editorial Aurora Model"
            className="w-full h-full object-cover object-left opacity-80 mix-blend-luminosity contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#172A35] via-transparent to-transparent" />
        </div>

        {/* Card Header Info */}
        <div className="relative z-10 space-y-2 max-w-[65%]">
          <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#B9D2E1] tracking-widest uppercase">
            <Sparkles className="w-3 h-3 text-[#B9D2E1]" />
            <span>EDITORIAL DROP</span>
          </div>

          <h3 className="font-condensed font-bold text-4xl uppercase tracking-wider text-[#F7FAFC] leading-none">
            AURORA<br />
            <span className="text-[#B9D2E1] text-2xl font-mono">SERIES</span>
          </h3>

          <p className="font-sans text-xs text-[#F2F7F9]/90 pt-1 leading-relaxed">
            "{MOCK_META.editorialText}"
          </p>
        </div>

        {/* Card Footer Info & Circular Action Button */}
        <div className="relative z-10 flex items-end justify-between pt-8 border-t border-[#B9D2E1]/20">
          <div className="font-mono text-xs">
            <span className="block text-[9px] text-[#829EAE] uppercase">VOLUME</span>
            <span className="font-bold text-[#B9D2E1]">01 — 07</span>
          </div>

          {/* Circular Diagonal Arrow Button */}
          <button
            onClick={() => {
              const el = document.getElementById('section-new-collection');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-12 h-12 rounded-full bg-[#B9D2E1] text-[#17242C] flex items-center justify-center shadow-lg hover:bg-[#F2F7F9] active:scale-95 transition-all"
            aria-label="Ver Coleção Aurora"
          >
            <ArrowUpRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};
