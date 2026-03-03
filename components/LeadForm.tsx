
import React, { useState } from 'react';
import SuccessModal from './SuccessModal';

interface LeadFormProps {
  className?: string;
}

const LeadForm: React.FC<LeadFormProps> = ({ className = "" }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Aqui você integraria com sua API ou ferramenta de CRM
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className={`w-full max-w-5xl mx-auto ${className}`}>
      <form 
        onSubmit={handleSubmit}
        className="bg-[#1A1A1A] p-2 md:p-3 rounded-[30px] md:rounded-full flex flex-col md:flex-row gap-3 md:gap-4 items-center border border-white/10 shadow-2xl"
      >
        <div className="w-full md:flex-1">
          <input
            type="text"
            placeholder="Seu nome"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-6 py-4 md:py-5 rounded-full bg-white text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-all font-medium"
          />
        </div>
        <div className="w-full md:flex-1">
          <input
            type="text"
            placeholder="(DDD) + WhatsApp"
            required
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            className="w-full px-6 py-4 md:py-5 rounded-full bg-white text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-all font-medium"
          />
        </div>
        <div className="w-full md:flex-1">
          <input
            type="email"
            placeholder="Seu email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-6 py-4 md:py-5 rounded-full bg-white text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-all font-medium"
          />
        </div>
        <button
          type="submit"
          className="w-full md:w-auto px-10 py-4 md:py-5 rounded-full korah-gradient text-white font-black text-lg hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-[#FF5A1F]/20 uppercase italic whitespace-nowrap"
        >
          QUERO TESTAR
        </button>
      </form>

      <SuccessModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default LeadForm;
