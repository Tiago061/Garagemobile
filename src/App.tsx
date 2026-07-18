import React from 'react';
import { AppProvider } from './context/AppContext';
import { MobileHeader } from './components/layout/MobileHeader';
import { BottomNav } from './components/layout/BottomNav';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { HighlightSelector } from './components/sections/HighlightSelector';
import { NewCollectionGrid } from './components/sections/NewCollectionGrid';
import { EditorialCard } from './components/sections/EditorialCard';
import { ConceptualBanner } from './components/sections/ConceptualBanner';
import { CategorySection } from './components/sections/CategorySection';
import { ColdOpsInventory } from './components/sections/ColdOpsInventory';
import { CampaignBanner } from './components/sections/CampaignBanner';
import { BenefitsSection } from './components/sections/BenefitsSection';
import { NewsletterSection } from './components/sections/NewsletterSection';
import { SizeBottomSheet } from './components/ui/SizeBottomSheet';
import { CartDrawer } from './components/ui/CartDrawer';
import { SearchModal } from './components/ui/SearchModal';
import { FilterBottomSheet } from './components/ui/FilterBottomSheet';
import { Toast } from './components/ui/Toast';
import { Snowflake } from 'lucide-react';

const TickerBar: React.FC = () => {
  const tickerText = "DROP 01 // SUBZERO 2026 // ARCTIC SUPPLY // FRETE GRÁTIS ACIMA DE R$ 2.000 // COLEÇÕES LIMITADAS // PROJETADO PARA O FRIO EXTREMO // ";
  return (
    <div className="bg-[#B9D2E1] text-[#17242C] py-2 overflow-hidden font-mono text-[10px] font-bold tracking-widest uppercase border-y border-[#58788B]/40 select-none">
      <div className="whitespace-nowrap animate-marquee flex items-center gap-4">
        <span>{tickerText}</span>
        <Snowflake className="w-3 h-3 shrink-0" />
        <span>{tickerText}</span>
        <Snowflake className="w-3 h-3 shrink-0" />
      </div>
    </div>
  );
};

export const MainApp: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#172A35] text-[#F7FAFC] font-sans relative pb-14">
      {/* Toast Notification Container */}
      <Toast />

      {/* Fixed Mobile Header */}
      <MobileHeader />

      {/* Main WebView Content */}
      <main>
        {/* 1. Hero Editorial Section */}
        <HeroSection />

        {/* Marquee Ticker */}
        <TickerBar />

        {/* 2. Highlights Selector Tabs */}
        <HighlightSelector />

        {/* 3. New Collection Grid */}
        <NewCollectionGrid />

        {/* 4. Editorial Card AURORA */}
        <EditorialCard />

        {/* 5. Conceptual Typographic Banner */}
        <ConceptualBanner />

        {/* 6. Shop By Category */}
        <CategorySection />

        {/* 7. Cold Ops Inventory (Best Sellers) */}
        <ColdOpsInventory />

        {/* 8. Campaign Banner SUBZERO */}
        <CampaignBanner />

        {/* 9. Benefits Section */}
        <BenefitsSection />

        {/* 10. Dark Newsletter Section */}
        <NewsletterSection />
      </main>

      {/* Editorial Footer */}
      <Footer />

      {/* Fixed Bottom Navigation Bar */}
      <BottomNav />

      {/* Interactive Overlays & Modals */}
      <SizeBottomSheet />
      <CartDrawer />
      <SearchModal />
      <FilterBottomSheet />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
