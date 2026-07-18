import React from 'react';
import { Snowflake, ArrowUpRight, Globe } from 'lucide-react';
import { MOCK_META } from '../../mock/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#17242C] text-[#829EAE] pt-10 pb-24 border-t border-[#58788B]/30 relative overflow-hidden">
      {/* Background Graphic Coordinates Watermark */}
      <div className="absolute top-2 right-4 text-[60px] font-mono font-bold text-[#58788B]/05 select-none pointer-events-none tracking-tighter">
        78°13'N
      </div>

      <div className="max-w-md mx-auto px-5 space-y-8">
        {/* Brand Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#B9D2E1] flex items-center justify-center text-[#17242C]">
              <Snowflake className="w-4 h-4" />
            </div>
            <h2 className="font-condensed font-bold text-2xl tracking-wider text-[#F7FAFC] uppercase">
              ARCTIC<span className="text-[#B9D2E1]">.</span>SUPPLY
            </h2>
          </div>
          <p className="font-mono text-xs text-[#829EAE] uppercase tracking-widest">
            {MOCK_META.tagline} // {MOCK_META.coordinates}
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 gap-6 font-mono text-xs pt-4 border-t border-[#58788B]/20">
          <div className="space-y-2.5">
            <span className="block text-[10px] text-[#B9D2E1] uppercase tracking-widest font-bold">
              ATENDIMENTO
            </span>
            <ul className="space-y-2 text-[#F7FAFC]/80 uppercase text-[11px]">
              <li className="hover:text-[#B9D2E1] cursor-pointer flex items-center gap-1">
                <span>Central Subzero</span>
                <ArrowUpRight className="w-3 h-3 text-[#58788B]" />
              </li>
              <li className="hover:text-[#B9D2E1] cursor-pointer">Política de Troca</li>
              <li className="hover:text-[#B9D2E1] cursor-pointer">Guia de Tamanhos</li>
              <li className="hover:text-[#B9D2E1] cursor-pointer">Rastrear Drop</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <span className="block text-[10px] text-[#B9D2E1] uppercase tracking-widest font-bold">
              REDES EDITORIAIS
            </span>
            <ul className="space-y-2 text-[#F7FAFC]/80 uppercase text-[11px]">
              <li className="hover:text-[#B9D2E1] cursor-pointer flex items-center gap-1">
                <span>Instagram @arctic</span>
                <ArrowUpRight className="w-3 h-3 text-[#58788B]" />
              </li>
              <li className="hover:text-[#B9D2E1] cursor-pointer flex items-center gap-1">
                <span>TikTok @arcticsupply</span>
                <ArrowUpRight className="w-3 h-3 text-[#58788B]" />
              </li>
              <li className="hover:text-[#B9D2E1] cursor-pointer flex items-center gap-1">
                <span>Pinterest Board</span>
                <ArrowUpRight className="w-3 h-3 text-[#58788B]" />
              </li>
            </ul>
          </div>
        </div>

        {/* Country & Currency */}
        <div className="flex items-center justify-between font-mono text-xs py-3 border-y border-[#58788B]/20 text-[#829EAE]">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#B9D2E1]" />
            <span className="uppercase text-[11px]">BRASIL / BRL (R$)</span>
          </div>
          <span className="text-[10px] text-[#B9D2E1]">WEBVIEW v1.0.4</span>
        </div>

        {/* Editorial Specs & Copyright */}
        <div className="space-y-2 font-mono text-[10px] text-[#829EAE]/70 uppercase tracking-widest">
          <div className="flex justify-between">
            <span>REGISTRO EDITORIAL: 2026-ARC</span>
            <span>STATUS: ACTIVE DROP</span>
          </div>
          <p className="text-center pt-2">
            © 2026 ARCTIC SUPPLY CO. TODOS OS DIREITOS RESERVADOS. PROJETADO PARA O FRIO EXTREMO E AMBIENTE URBANO.
          </p>
        </div>
      </div>
    </footer>
  );
};
