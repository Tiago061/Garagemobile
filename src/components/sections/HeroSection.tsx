import React from 'react';
import { ArrowUpRight, ShieldAlert, Compass } from 'lucide-react';
import { MOCK_META } from '../../mock/mockData';

export const HeroSection: React.FC = () => {
  const scrollToCollection = () => {
    const el = document.getElementById('section-new-collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[85vh] bg-gradient-to-b from-[#172A35] via-[#58788B] to-[#172A35] pt-24 pb-12 overflow-hidden flex flex-col justify-between border-b border-[#58788B]/40 bg-noise">
      {/* Background Graphic Grid & Mountains SVG Overlay */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />
      <div className="absolute -top-10 -right-20 w-80 h-80 rounded-full bg-[#B9D2E1]/10 blur-3xl pointer-events-none" />

      {/* Hero Header Technical Metadata */}
      <div className="max-w-md mx-auto px-5 w-full z-10 space-y-4">
        <div className="flex items-center justify-between font-mono text-[9px] text-[#B9D2E1] tracking-widest uppercase border-b border-[#B9D2E1]/20 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#B9D2E1] animate-ice-pulse rounded-full" />
            <span>{MOCK_META.dropCode}</span>
          </div>
          <span>COORD: {MOCK_META.coordinates}</span>
        </div>

        {/* Small Category Badge */}
        <div className="inline-block bg-[#172A35]/80 backdrop-blur-md border border-[#B9D2E1]/40 px-3 py-1 text-[10px] font-mono font-bold text-[#F2F7F9] uppercase tracking-widest shadow-lg">
          DROP 01 — WINTER COLLECTION
        </div>

        {/* Big Editorial Headline */}
        <div className="space-y-1">
          <h2 className="font-condensed font-bold text-5xl sm:text-6xl text-[#F7FAFC] uppercase tracking-tight leading-[0.9] drop-shadow-md">
            BUILT FOR<br />
            <span className="text-[#B9D2E1] font-extrabold">THE COLD.</span>
          </h2>
          <p className="font-sans text-xs text-[#F2F7F9]/90 max-w-xs pt-1 tracking-wide">
            {MOCK_META.subtagline}
          </p>
        </div>
      </div>

      {/* Main Cutout Model Photography */}
      <div className="relative my-4 w-full max-w-md mx-auto h-[340px] flex items-center justify-center z-0">
        {/* Abstract Cold Graphic Ring behind image */}
        <div className="absolute w-64 h-64 border border-[#B9D2E1]/20 rounded-full animate-spin" style={{ animationDuration: '40s' }} />
        <div className="absolute w-48 h-48 border border-dashed border-[#58788B]/40 rounded-full" />

        {/* Cutout Image */}
        <img
          src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1000"
          alt="Arctic Model Puffer Jacket"
          className="relative z-10 h-full object-cover object-top filter contrast-110 drop-shadow-[0_20px_30px_rgba(23,42,53,0.8)] mix-blend-normal"
        />

        {/* Floating Technical Tags over Photography */}
        <div className="absolute bottom-4 left-4 z-20 bg-[#172A35]/90 backdrop-blur-md border border-[#58788B]/40 p-2 font-mono text-[9px] text-[#F7FAFC] uppercase space-y-0.5">
          <div className="text-[#B9D2E1] font-bold">PEÇA: ARC-7813-SLV</div>
          <div>ISOLAMENTO: 800-FILL</div>
          <div>ESTOQUE: 150 PEÇAS</div>
        </div>

        <div className="absolute top-8 right-4 z-20 bg-[#294F66]/90 backdrop-blur-md border border-[#B9D2E1]/30 p-2 font-mono text-[9px] text-[#F7FAFC] uppercase flex items-center gap-1">
          <ShieldAlert className="w-3 h-3 text-[#B9D2E1]" />
          <span>SUBZERO RATED</span>
        </div>
      </div>

      {/* Hero Call to Actions & Price Footer */}
      <div className="max-w-md mx-auto px-5 w-full z-10 space-y-4">
        <div className="flex items-baseline justify-between font-mono border-t border-[#B9D2E1]/20 pt-3">
          <span className="text-[10px] text-[#829EAE] uppercase tracking-widest">
            COLEÇÃO A PARTIR DE:
          </span>
          <span className="text-lg font-bold text-[#F7FAFC]">
            R$ 850<span className="text-xs text-[#829EAE]">,00</span>
          </span>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={scrollToCollection}
            className="py-3.5 bg-[#B9D2E1] text-[#17242C] font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 btn-geometric hover:bg-[#F2F7F9]"
          >
            <span>EXPLORAR</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            onClick={scrollToCollection}
            className="py-3.5 bg-[#172A35]/80 text-[#F7FAFC] border border-[#58788B]/60 font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:border-[#B9D2E1] transition-colors"
          >
            <span>LOOKBOOK</span>
            <Compass className="w-3.5 h-3.5 text-[#B9D2E1]" />
          </button>
        </div>
      </div>
    </section>
  );
};
