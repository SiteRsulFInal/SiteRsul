import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/5541989015722?text=Olá%20equipe%20Rsul!%20Quero%20um%20orçamento%20de%20manutenção.', '_blank');
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img 
                src="https://i.ibb.co/Kp3JtNHv/LOGO-AZUL-TDM-Inspe-o-Preditiva-Engenharia-e-Manuten-o-LTDA-2.png" 
                alt="Rsul Soluções" 
                className="h-12 w-auto cursor-pointer"
                onClick={() => scrollToSection('home')}
              />
            </div>

            <nav className="hidden md:flex space-x-8">
              {[
                { label: 'Início', id: 'home' },
                { label: 'Sobre', id: 'about' },
                { label: 'Serviços', id: 'services' },
                { label: 'Estrutura', id: 'structure' },
                { label: 'Qualidade', id: 'quality' },
                { label: 'Contato', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-[#252853] hover:text-[#df6b12] transition-colors font-semibold"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
                {[
                  { label: 'Início', id: 'home' },
                  { label: 'Sobre', id: 'about' },
                  { label: 'Serviços', id: 'services' },
                  { label: 'Estrutura', id: 'structure' },
                  { label: 'Qualidade', id: 'quality' },
                  { label: 'Contato', id: 'contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block text-[#252853] hover:text-[#df6b12] px-3 py-2 text-base font-semibold"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>
  );
};

export default Header;