
import React, { useEffect, useRef, useState } from 'react';
import LeadForm from './LeadForm';

const FinalVisual: React.FC = () => {
  const imageUrl = "https://i.ibb.co/67v7Zjjg/korah-community-Oo-D3dxtb.png";
  const badgeLogoUrl = "https://i.ibb.co/4wVRTr5R/Captura-de-Tela-2026-01-22-a-s-22-28-13-removebg-preview.png";

  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="pt-32 md:pt-48 pb-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Cabeçalho da Comunidade com Reveal */}
        <div className={`flex flex-col items-center text-center mb-16 space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#FF5A1F]/10 border border-[#FF5A1F]/30 text-[#FF5A1F] text-[10px] font-black tracking-widest uppercase italic shadow-2xl shadow-[#FF5A1F]/10 animate-glow">
            <img 
              src={badgeLogoUrl} 
              alt="Korah Icon" 
              className="w-5 h-5 mr-3 object-contain brightness-110"
            />
            Comunidade
          </div>

          <h2 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight">
            Corra junto com a <span className="text-[#FF5A1F]">Korah</span>
          </h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-3xl leading-relaxed font-medium">
            Faça parte de uma comunidade de corredores que compartilham a mesma paixão. 
            Treinos em grupo, eventos exclusivos e muita motivação.
          </p>
        </div>

        {/* Container da Imagem com Reveal e escala */}
        <div className={`relative w-full rounded-[40px] md:rounded-[56px] overflow-hidden shadow-2xl shadow-black/20 border border-white/5 group mb-20 bg-[#111] transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'}`}>
          <img 
            src={imageUrl} 
            className="w-full h-auto block object-cover transform transition-transform duration-1000 group-hover:scale-[1.02]" 
            alt="Korah Community Showcase"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
        </div>

        {/* Chamada Final para Ação com Reveal escalonado */}
        <div className={`max-w-4xl mx-auto text-center space-y-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
           <h3 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] text-white">
             O FUTURO DA CORRIDA É <span className="text-[#FF5A1F]">AGORA.</span>
           </h3>
           <p className="text-gray-400 text-xl md:text-2xl font-medium leading-relaxed">
             Não fique para trás. A revolução do treino inteligente já começou e você tem um lugar reservado.
           </p>
           
           <div className={`w-full pt-8 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <LeadForm />
           </div>
           
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-700 pt-8">
             Vagas limitadas para os membros fundadores
           </p>
        </div>
      </div>
    </section>
  );
};

export default FinalVisual;
