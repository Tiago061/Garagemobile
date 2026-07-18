import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, ArrowUpRight } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products, openSizeSheet } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  if (!isSearchOpen) return null;

  const popularSearches = ['PUFFER', 'HOODIE', 'CARGO', 'BEANIE', 'GORE-TEX'];

  const filteredProducts = searchTerm.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.code.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 bg-[#172A35]/95 backdrop-blur-md flex flex-col pt-safe pb-safe animate-fadeIn">
      {/* Search Header Bar */}
      <div className="p-4 border-b border-[#58788B]/30 flex items-center gap-3">
        <Search className="w-5 h-5 text-[#B9D2E1] shrink-0" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="BUSCAR PEÇA, CÓDIGO OU CATEGORIA..."
          autoFocus
          className="w-full bg-transparent font-mono text-xs text-[#F7FAFC] placeholder-[#829EAE] outline-none tracking-wider uppercase"
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm('')} className="text-[#829EAE]">
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => setIsSearchOpen(false)}
          className="text-xs font-mono text-[#B9D2E1] tracking-widest uppercase px-2 py-1 border border-[#58788B]/40"
        >
          FECHAR
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {!searchTerm ? (
          <div>
            <span className="block text-[10px] font-mono text-[#829EAE] uppercase tracking-widest mb-3">
              TERMOS MAIS BUSCADOS
            </span>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchTerm(term)}
                  className="px-3 py-1.5 bg-[#58788B]/20 border border-[#58788B]/40 font-mono text-xs text-[#F7FAFC] uppercase hover:border-[#B9D2E1] transition-all"
                >
                  #{term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <span className="block text-[10px] font-mono text-[#829EAE] uppercase tracking-widest mb-3">
              RESULTADOS PARA "{searchTerm}" ({filteredProducts.length})
            </span>

            {filteredProducts.length === 0 ? (
              <p className="text-xs font-mono text-[#829EAE] py-8 text-center">
                NENHUMA PEÇA ENCONTRADA COM ESSES TERMOS.
              </p>
            ) : (
              <div className="space-y-3">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      openSizeSheet(p);
                    }}
                    className="bg-[#58788B]/10 border border-[#58788B]/30 p-2.5 flex items-center justify-between cursor-pointer active:bg-[#58788B]/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt={p.name} className="w-12 h-14 object-cover bg-[#B9D2E1]" />
                      <div>
                        <span className="text-[9px] font-mono text-[#829EAE] uppercase">{p.code}</span>
                        <h4 className="font-heading font-bold text-xs text-[#F7FAFC] uppercase">{p.name}</h4>
                        <span className="font-mono text-xs font-bold text-[#B9D2E1]">
                          R$ {p.price.toLocaleString('pt-BR')}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B9D2E1]" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
