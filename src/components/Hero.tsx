import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/5541989015722?text=Olá%20equipe%20Rsul!%20Quero%20um%20orçamento%20de%20manutenção.', '_blank');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://i.ibb.co/8L7pFRNK/Banner-background-da-sess-o-1.png)',
        }}
      >
        <div className="absolute inset-0 bg-[#252853]/70"></div>
      </div>
      
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4 pt-32 md:pt-24 lg:pt-16 pb-16 md:pb-20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Excelência em <span className="text-[#df6b12]">Manutenção Preditiva</span> e <span className="text-[#df6b12]">Motores Elétricos</span>
        </h1>
        <p className="text-xl md:text-2xl mb-10 opacity-90 leading-relaxed max-w-4xl mx-auto">
          Diagnósticos precisos, tecnologias avançadas e profissionais especialistas para elevar a confiabilidade dos seus ativos.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={openWhatsApp}
            className="bg-[#df6b12] hover:bg-[#c55a0f] text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
          >
            <MessageCircle className="h-6 w-6" />
            Falar com especialista
          </button>
          <button
            onClick={scrollToServices}
            className="bg-transparent border-2 border-white hover:bg-white hover:text-[#252853] text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-105"
          >
            Nossos serviços
            <ArrowRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;