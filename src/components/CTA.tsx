import React from 'react';
import { MessageCircle } from 'lucide-react';

const CTA = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/5541989015722?text=Olá%20equipe%20Rsul!%20Quero%20um%20orçamento%20de%20manutenção.', '_blank');
  };

  return (
    <section className="py-20 bg-[#252853]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-8">
          Quer elevar a <span className="text-[#df6b12]">confiabilidade</span> dos seus ativos?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Entre em contato conosco e descubra como nossa expertise pode transformar a manutenção dos seus equipamentos
        </p>
        <button
          onClick={openWhatsApp}
          className="bg-[#df6b12] hover:bg-[#c55a0f] text-white px-12 py-5 rounded-2xl font-bold text-xl flex items-center gap-4 mx-auto transition-all transform hover:scale-105 shadow-xl"
        >
          <MessageCircle className="h-7 w-7" />
          Falar agora pelo WhatsApp
        </button>
      </div>
    </section>
  );
};

export default CTA;