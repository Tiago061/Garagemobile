import React from 'react';
import { useApp } from '../../context/AppContext';
import { TabHighlight } from '../../types';
import { Sparkles, Flame, ShieldAlert } from 'lucide-react';

export const HighlightSelector: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  const tabs: { id: TabHighlight; label: string; icon: React.ReactNode }[] = [
    { id: 'NEW DROP', label: 'NEW DROP', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'BEST SELLERS', label: 'BEST SELLERS', icon: <Flame className="w-3.5 h-3.5" /> },
    { id: 'LIMITED EDITION', label: 'LIMITED EDITION', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="bg-[#172A35] border-b border-[#58788B]/30 sticky top-[60px] z-30 shadow-md">
      <div className="max-w-md mx-auto px-4 overflow-x-auto no-scrollbar py-2.5 flex items-center gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-wider whitespace-nowrap shrink-0 flex items-center gap-2 transition-all border ${
                isActive
                  ? 'bg-[#B9D2E1] text-[#17242C] border-[#B9D2E1] font-bold shadow-sm'
                  : 'bg-[#58788B]/10 text-[#829EAE] border-[#58788B]/30 hover:text-[#F7FAFC]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
