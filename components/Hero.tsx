
import React, { useEffect, useState } from 'react';
import LeadForm from './LeadForm';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const badgeLogoUrl = "https://i.ibb.co/4wVRTr5R/Captura-de-Tela-2026-01-22-a-s-22-28-13-removebg-preview.png";

  useEffect(() => {
    // Pequeno delay para garantir que a animação seja percebida após o load
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Seleção manual de IDs para garantir 2 homens e 2 mulheres distintos
  const avatarImages = [
    { id: 1, url: "https://i.pravatar.cc/100?img=11" }, // Homem
    { id: 2, url: "https://i.pravatar.cc/100?img=32" }, // Mulher
    { id: 3, url: "https://i.pravatar.cc/100?img=12" }, // Homem
    { id: 4, url: "https://i.pravatar.cc/100?img=5" }   // Mulher
  ];

  return (
    <section className="relative pt-32 pb-12 lg:pt-48 lg:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          
          {/* Badge com Reveal */}
          <div className={`inline-flex items-center px-5 py-2.5 rounded-full bg-[#FF5A1F]/10 border border-[#FF5A1F]/30 text-[#FF5A1F] text-[10px] font-black tracking-widest uppercase italic shadow-2xl shadow-[#FF5A1F]/10 animate-glow transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <img 
              src={badgeLogoUrl} 
              alt="Korah Icon" 
              className="w-5 h-5 mr-3 object-contain brightness-110"
            />
            Pré-lançamento exclusivo
          </div>
          
          {/* Título com Reveal */}
          <h1 className={`text-5xl md:text-8xl font-extrabold leading-[1.05] tracking-tighter uppercase italic max-w-5xl text-white transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Ganhe <span className="text-[#FF5A1F]">60 dias grátis</span> de treino inteligente no WhatsApp
          </h1>
          
          {/* Descrição com Reveal */}
          <p className={`text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed font-medium transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Seja um dos primeiros a usar a IA treinadora, especializada nos melhores métodos de corrida.
          </p>

          {/* CTA com Reveal */}
          <div className={`w-full pt-6 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <LeadForm />
          </div>

          {/* Atletas com Reveal - Agora com 2 homens e 2 mulheres sem repetição */}
          <div className={`flex items-center gap-4 pt-4 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="flex -space-x-3">
              {avatarImages.map((avatar) => (
                <img 
                  key={avatar.id} 
                  src={avatar.url} 
                  className="w-12 h-12 rounded-full border-2 border-black object-cover shadow-xl" 
                  alt="Atleta Korah" 
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">+387 inscritos hoje</p>
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-[#FF5A1F]/5 rounded-full blur-[180px] -z-10 animate-pulse duration-[10000ms]"></div>
    </section>
  );
};

export default Hero;
