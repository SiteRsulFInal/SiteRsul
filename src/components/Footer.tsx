import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openInstagram = () => {
    window.open('https://www.instagram.com/rsulsolucoes', '_blank');
  };

  return (
    <footer className="bg-[#252853] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <img 
              src="https://i.ibb.co/Kp3JtNHv/LOGO-AZUL-TDM-Inspe-o-Preditiva-Engenharia-e-Manuten-o-LTDA-2.png" 
              alt="Rsul Soluções" 
              className="h-16 w-auto mb-4 filter brightness-0 invert"
            />
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Soluções em manutenção preditiva e motores elétricos com rigor técnico, tecnologia e confiabilidade.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-gray-300">
              <li><button onClick={() => scrollToSection('home')} className="hover:text-[#df6b12] transition-colors">Início</button></li>
              <li><button onClick={() => scrollToSection('about')} className="hover:text-[#df6b12] transition-colors">Sobre</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-[#df6b12] transition-colors">Serviços</button></li>
              <li><button onClick={() => scrollToSection('structure')} className="hover:text-[#df6b12] transition-colors">Estrutura</button></li>
              <li><button onClick={() => scrollToSection('quality')} className="hover:text-[#df6b12] transition-colors">Qualidade</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-[#df6b12] transition-colors">Contato</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0 text-[#df6b12]" />
                <div className="text-sm">
                  <div>+55 41 98901-5722</div>
                  <div>+55 41 3617-0043</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0 text-[#df6b12]" />
                <span className="text-sm">contato@rsulsolucoes.com.br</span>
              </div>
              <div className="flex items-start gap-3">
                <Instagram className="h-5 w-5 mt-0.5 flex-shrink-0 text-[#df6b12]" />
                <button 
                  onClick={openInstagram}
                  className="text-sm hover:text-[#df6b12] transition-colors"
                >
                  @rsulsolucoes
                </button>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-[#df6b12]" />
                <span className="text-sm">Rodovia dos Minérios, 12630<br />Tranqueira – Almirante Tamandaré-PR</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Rsul Soluções Industriais e Motores Elétricos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;