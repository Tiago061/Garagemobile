import React, { useState } from 'react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NewsletterSection: React.FC = () => {
  const { showToast } = useApp();
  const [email, setEmail] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Por favor, informe um e-mail válido.');
      return;
    }
    if (!acceptedTerms) {
      showToast('Por favor, aceite os termos.');
      return;
    }
    showToast('INSCRITO COM SUCESSO! BEM-VINDO AO COLD SIDE.');
    setEmail('');
  };

  return (
    <section className="py-10 bg-gradient-to-b from-[#17242C] to-[#172A35] text-[#F7FAFC] border-t border-[#58788B]/40">
      <div className="max-w-md mx-auto px-5 space-y-4">
        {/* Editorial Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#B9D2E1] uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B9D2E1]" />
            <span>ARCTIC INSIDERS // EARLY ACCESS</span>
          </div>

          <h3 className="font-condensed font-bold text-4xl text-[#F7FAFC] uppercase tracking-wider leading-none">
            JOIN THE<br />
            <span className="text-[#B9D2E1]">COLD SIDE.</span>
          </h3>

          <p className="font-sans text-xs text-[#829EAE] leading-relaxed">
            Receba acesso antecipado a novos drops, coleções limitadas e campanhas exclusivas diretamente no seu e-mail.
          </p>
        </div>

        {/* Form Input */}
        <form onSubmit={handleSubmit} className="space-y-3 pt-2">
          <div className="relative flex items-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="SEU SEU MELHOR E-MAIL..."
              className="w-full bg-[#172A35] border border-[#58788B]/50 px-4 py-3.5 font-mono text-xs text-[#F7FAFC] placeholder-[#829EAE] outline-none focus:border-[#B9D2E1] transition-colors uppercase tracking-wider pr-14"
            />
            <button
              type="submit"
              className="absolute right-1 w-11 h-11 bg-[#B9D2E1] text-[#17242C] flex items-center justify-center font-bold btn-geometric hover:bg-[#F2F7F9]"
              aria-label="Inscrever-se"
            >
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>

          {/* Terms Checkbox */}
          <label className="flex items-start gap-2 cursor-pointer pt-1">
            <button
              type="button"
              onClick={() => setAcceptedTerms(!acceptedTerms)}
              className={`w-4 h-4 rounded-none border shrink-0 flex items-center justify-center mt-0.5 transition-colors ${
                acceptedTerms ? 'bg-[#B9D2E1] border-[#B9D2E1] text-[#17242C]' : 'border-[#58788B]/60 bg-[#172A35]'
              }`}
            >
              {acceptedTerms && <Check className="w-3 h-3 stroke-[3]" />}
            </button>
            <span className="font-mono text-[10px] text-[#829EAE] uppercase leading-tight">
              CONCORDO COM OS <strong className="text-[#F7FAFC]">TERMOS DE PRIVACIDADE</strong> DA ARCTIC SUPPLY.
            </span>
          </label>
        </form>
      </div>
    </section>
  );
};
