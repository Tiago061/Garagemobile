import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Trash2, Plus, Minus, ArrowUpRight, ShoppingBag, Truck } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, cartCount } = useApp();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 2000;
  const missingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);
  const freeShippingPercent = Math.min(100, (cartTotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

      {/* Slide Drawer Content */}
      <div className="relative w-full max-w-md bg-[#172A35] text-[#F7FAFC] h-full flex flex-col justify-between border-l border-[#58788B]/30 z-10 pt-safe pb-safe shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-[#58788B]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#B9D2E1]" />
            <span className="font-heading font-bold text-lg tracking-wider uppercase">
              SACOLA DE COMPRAS
            </span>
            <span className="bg-[#B9D2E1] text-[#17242C] font-mono font-bold text-xs px-2 py-0.5 ml-1">
              {cartCount}
            </span>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-[#829EAE] hover:text-[#F7FAFC] active:scale-90"
            aria-label="Fechar Sacola"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-[#58788B]/20 px-4 py-3 border-b border-[#58788B]/30">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[#B9D2E1] mb-1.5">
            <Truck className="w-4 h-4 shrink-0" />
            {missingForFreeShipping === 0 ? (
              <span className="text-[#F2F7F9] font-bold">FRETE SUBZERO EXPEDITED GRÁTIS LIBERADO!</span>
            ) : (
              <span>
                ADICIONE <strong>R$ {missingForFreeShipping.toLocaleString('pt-BR')}</strong> PARA FRETE GRÁTIS
              </span>
            )}
          </div>
          <div className="w-full h-1.5 bg-[#172A35] overflow-hidden">
            <div
              className="h-full bg-[#B9D2E1] transition-all duration-300"
              style={{ width: `${freeShippingPercent}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-6">
              <div className="w-16 h-16 border border-[#58788B]/40 flex items-center justify-center mb-4 text-[#829EAE]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-heading font-bold text-lg uppercase text-[#F7FAFC]">
                SUA SACOLA ESTÁ VAZIA
              </p>
              <p className="font-mono text-xs text-[#829EAE] max-w-xs mt-2 mb-6 uppercase tracking-wider">
                Explore o drop winter 26 e adicione peças exclusivas ao seu inventário.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="bg-[#B9D2E1] text-[#17242C] px-6 py-3 font-mono font-bold text-xs uppercase tracking-widest flex items-center gap-2"
              >
                <span>EXPLORAR COLEÇÃO</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            cart.map((item, index) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${index}`}
                className="bg-[#58788B]/10 border border-[#58788B]/30 p-3 flex gap-3 relative"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover bg-[#B9D2E1] shrink-0 border border-[#58788B]/40"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-heading font-bold text-xs text-[#F7FAFC] uppercase line-clamp-1 pr-4">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                        className="text-[#829EAE] hover:text-red-400 p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[10px] text-[#829EAE] uppercase mt-1">
                      <span>TAM: <strong className="text-[#B9D2E1]">{item.selectedSize}</strong></span>
                      <span>•</span>
                      <span>COR: <strong>{item.selectedColor}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#58788B]/20">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-[#58788B]/40 bg-[#172A35]">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, -1)}
                        className="w-6 h-6 flex items-center justify-center text-[#829EAE] hover:text-[#F7FAFC]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center font-mono text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, 1)}
                        className="w-6 h-6 flex items-center justify-center text-[#829EAE] hover:text-[#F7FAFC]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-mono font-bold text-xs text-[#F7FAFC]">
                      R$ {(item.product.price * item.quantity).toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-[#58788B]/30 bg-[#172A35]">
            <div className="space-y-1.5 font-mono text-xs mb-4">
              <div className="flex justify-between text-[#829EAE]">
                <span>SUBTOTAL:</span>
                <span>R$ {cartTotal.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between text-[#829EAE]">
                <span>ENVIO ESTIMADO:</span>
                <span className="text-[#B9D2E1]">
                  {missingForFreeShipping === 0 ? 'GRÁTIS' : 'R$ 45,00'}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#F7FAFC] pt-2 border-t border-[#58788B]/30">
                <span>TOTAL ESTIMADO:</span>
                <span className="text-[#B9D2E1]">
                  R$ {(cartTotal + (missingForFreeShipping === 0 ? 0 : 45)).toLocaleString('pt-BR')}
                </span>
              </div>
            </div>

            <button
              onClick={() => alert('Simulação de comunicação nativa WebView -> Checkout!')}
              className="w-full py-4 bg-[#B9D2E1] text-[#17242C] font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 btn-geometric hover:bg-[#F2F7F9]"
            >
              <span>FINALIZAR PEDIDO</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <span className="block text-[9px] font-mono text-center text-[#829EAE] uppercase mt-2">
              🔒 PAGAMENTO PROTEGIDO // ENCRYPTED SUBZERO PROTOCOL
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
