import React from 'react';
import { Truck, RefreshCw, Lock, Sparkles } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: <Truck className="w-5 h-5 text-[#B9D2E1]" />,
      title: 'FRETE EXPEDITED GRÁTIS',
      desc: 'Em compras acima de R$ 2.000 com envio expresso.',
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-[#B9D2E1]" />,
      title: 'TROCA SEM COMPLICAÇÃO',
      desc: '30 dias para trocas ou devoluções no Brasil.',
    },
    {
      icon: <Lock className="w-5 h-5 text-[#B9D2E1]" />,
      title: 'PAGAMENTO PROTEGIDO',
      desc: 'Criptografia militar e parcelamento em até 10x.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#B9D2E1]" />,
      title: 'DROPS EXCLUSIVOS',
      desc: 'Edições limitadas numeradas com certificado.',
    },
  ];

  return (
    <section className="py-8 bg-[#17242C] border-t border-[#58788B]/30">
      <div className="max-w-md mx-auto px-4">
        <div className="grid grid-cols-2 gap-3">
          {benefits.map((b, idx) => (
            <div
              key={idx}
              className="bg-[#58788B]/10 border border-[#58788B]/30 p-3 flex flex-col gap-2"
            >
              <div className="w-8 h-8 bg-[#172A35] border border-[#58788B]/40 flex items-center justify-center">
                {b.icon}
              </div>
              <h4 className="font-mono font-bold text-[11px] text-[#F7FAFC] uppercase tracking-wider">
                {b.title}
              </h4>
              <p className="font-sans text-[10px] text-[#829EAE] leading-tight">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
