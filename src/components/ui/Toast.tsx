import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm pointer-events-none animate-bounce">
      <div className="bg-[#172A35]/95 backdrop-blur-md border border-[#B9D2E1]/30 text-[#F7FAFC] px-4 py-3 shadow-2xl flex items-center gap-3">
        <CheckCircle2 className="w-5 h-5 text-[#B9D2E1] shrink-0" />
        <span className="font-mono text-xs tracking-wider uppercase">{toastMessage}</span>
      </div>
    </div>
  );
};
