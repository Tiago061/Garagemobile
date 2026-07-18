import React from 'react';
import { ArrowUpRight, Snowflake, Compass } from 'lucide-react';

export const CampaignBanner: React.FC = () => {
  return (
    <section className="my-8 max-w-md mx-auto px-4">
      <div className="relative bg-[#17242C] border border-[#58788B]/40 overflow-hidden p-6 text-[#F7FAFC] flex flex-col justify-between min-h-[420px] bg-noise">
        {/* Background Mountain Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000"
            alt="Frozen Mountains Campaign"
            className="w-full h-full object-cover mix-blend-overlay opacity-50 filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#172A35] via-[#172A35]/60 to-transparent" />
        </div>

        {/* Large Semi-Hidden Background Lettering "SUBZERO" */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-condensed font-extrabold text-[110px] text-[#B9D2E1]/10 pointer-events-none select-none tracking-tighter uppercase leading-none z-0">
          SUBZERO
        </div>

        {/* Campaign Top Metadata */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-[#B9D2E1] uppercase tracking-widest border-b border-[#B9D2E1]/20 pb-2">
          <div className="flex items-center gap-1">
            <Snowflake className="w-3 h-3 text-[#B9D2E1]" />
            <span>CAMPANHA OFICIAL // 2026</span>
          </div>
          <span>ALPES SVALBARD</span>
        </div>

        {/* Campaign Central Editorial Message */}
        <div className="relative z-10 my-8 space-y-3 max-w-xs">
          <div className="inline-block bg-[#294F66]/80 text-[#F2F7F9] font-mono text-[9px] px-2.5 py-0.5 uppercase tracking-widest border border-[#B9D2E1]/30">
            ARCTIC EXPEDITION 01
          </div>
          <h3 className="font-condensed font-bold text-4xl text-[#F7FAFC] uppercase tracking-wider leading-none">
            ENGINEERED FOR THE URBAN FROST
          </h3>
          <p className="font-sans text-xs text-[#F2F7F9]/80 leading-relaxed">
            Testado sob temperaturas extremas de -25°C em expedições árticas. Modelagem tática adaptada para o concreto da cidade.
          </p>
        </div>

        {/* Campaign Footer Buttons & Scroll Hint */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between font-mono text-[9px] text-[#829EAE] border-t border-[#58788B]/30 pt-3">
            <span>DROP STATUS: ACTIVE</span>
            <span className="flex items-center gap-1">
              <Compass className="w-3 h-3 text-[#B9D2E1]" />
              EXPEDIÇÃO SUBZERO
            </span>
          </div>

          <button
            onClick={() => {
              const el = document.getElementById('section-new-collection');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full py-3.5 bg-[#B9D2E1] text-[#17242C] font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 btn-geometric hover:bg-[#F2F7F9]"
          >
            <span>VER CAMPANHA COMPLETA</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
