import React from 'react';
import { Instagram, Users, Heart, MessageCircle } from 'lucide-react';

const InstagramSection = () => {
  const openInstagram = () => {
    window.open('https://www.instagram.com/rsulsolucoes', '_blank');
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg">
                <Instagram className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-[#252853]">
                Siga nosso <span className="text-[#df6b12]">Instagram</span>
              </h2>
            </div>
            
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Acompanhe nossos projetos, cases de sucesso e bastidores dos serviços técnicos. 
              Compartilhamos conhecimento, dicas e novidades do setor industrial.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-[#252853] mb-1">Cases Reais</h3>
                <p className="text-sm text-gray-600">Projetos e soluções aplicadas</p>
              </div>
              
              <div className="text-center">
                <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-[#252853] mb-1">Bastidores</h3>
                <p className="text-sm text-gray-600">Equipe em ação no campo</p>
              </div>
              
              <div className="text-center">
                <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-[#252853] mb-1">Dicas Técnicas</h3>
                <p className="text-sm text-gray-600">Conhecimento compartilhado</p>
              </div>
            </div>

            <button
              onClick={openInstagram}
              className="bg-[#df6b12] hover:bg-[#c55a0f] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all transform hover:scale-105 shadow-lg"
            >
              <Instagram className="h-6 w-6" />
              Seguir @rsulsolucoes
            </button>
          </div>
          
          <div className="relative">
            <img
              src="https://i.ibb.co/kgqfWB4h/insta.png"
              alt="Instagram Rsul Soluções"
             className="rounded-2xl w-2/3 h-auto object-cover mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;