
import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Rocket, Copy, CheckCircle2 } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose }) => {
  const logoUrl = "https://i.ibb.co/tTsg21hr/Logo-korah.png";

  const [copied, setCopied] = React.useState(false);

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('KORAH60');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-[#0A0A0A] border border-white/10 rounded-[40px] overflow-hidden shadow-[0_0_50px_rgba(255,90,31,0.15)]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors z-10 p-2"
            >
              <X size={24} />
            </button>

            <div className="p-8 md:p-12 flex flex-col items-center text-center">
              {/* Logo */}
              <img src={logoUrl} alt="Korah" className="h-10 md:h-12 w-auto mb-8" />

              {/* Header */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF5A1F]/10 border border-[#FF5A1F]/20 text-[#FF5A1F] text-xs font-black uppercase tracking-widest mb-6">
                <Trophy size={14} />
                O seu lugar está reservado!
              </div>

              <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-tight text-white mb-6">
                Parabéns! Você acaba de desbloquear o acesso VIP à revolução da <span className="text-[#FF5A1F]">Korah.ia</span>
              </h2>

              <div className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 mb-8">
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-3">
                  Seu presente de boas-vindas está liberado:
                </p>
                <div className="text-xl md:text-2xl font-black text-[#FF5A1F] italic uppercase mb-4">
                  60 DIAS GRÁTIS DE ACESSO TOTAL
                </div>
                
                <div 
                  onClick={handleCopyCoupon}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-black border border-[#FF5A1F]/30 cursor-pointer hover:border-[#FF5A1F] transition-all group relative"
                >
                  <span className="text-white font-black tracking-widest">CUPOM: KORAH60</span>
                  <div className="flex items-center gap-1 text-[#FF5A1F] text-[10px] font-bold uppercase">
                    {copied ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                    <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6 text-left">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FF5A1F]/10 flex items-center justify-center shrink-0 text-[#FF5A1F]">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-black italic uppercase tracking-tight mb-1">O próximo passo é o mais importante:</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Para validar seu cupom, garantir seu Selo de Membro Fundador e entrar automaticamente na lista do nosso sorteio exclusivo, você só precisa finalizar seu cadastro agora.
                    </p>
                  </div>
                </div>

                <p className="text-gray-500 text-xs font-medium text-center italic">
                  Não deixe sua vaga de Fundador para depois — os benefícios desta fase são únicos e limitados.
                </p>
              </div>

              <button
                onClick={() => window.open('https://wa.me/your-number', '_blank')}
                className="w-full mt-10 py-6 rounded-2xl korah-gradient text-white font-black text-xl md:text-2xl hover:brightness-110 transition-all active:scale-95 shadow-2xl shadow-[#FF5A1F]/30 uppercase italic"
              >
                QUERO SER MEMBRO FUNDADOR AGORA
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

export default SuccessModal;
