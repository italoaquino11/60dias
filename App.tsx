
import React, { useState, useCallback } from 'react';
import Hero from './components/Hero';
import WhatIsKorah from './components/WhatIsKorah';
import WhyJoin from './components/WhyJoin';
import Giveaways from './components/Giveaways';
import QuizModal from './components/QuizModal';
import FinalVisual from './components/FinalVisual';
import Footer from './components/Footer';

const App: React.FC = () => {
  // URL direta atualizada para o logo da Korah
  const logoUrl = "https://i.ibb.co/tTsg21hr/Logo-korah.png"; 

  const KorahLogo = () => (
    <div className="flex items-center group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <img src={logoUrl} alt="KORAH" className="h-8 md:h-10 w-auto object-contain" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#FF5A1F] selection:text-white">
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-center md:justify-between">
          <KorahLogo />
        </div>
      </nav>

      <main>
        <Hero />
        <WhatIsKorah />
        <Giveaways />
        <WhyJoin />
        <FinalVisual />
      </main>

      <Footer />
    </div>
  );
};

export default App;
