import React, { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', email: '', company: '', message: '' });
    }, 3000);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/5541989015722?text=Olá%20equipe%20Rsul!%20Quero%20um%20orçamento%20de%20manutenção.', '_blank');
  };

  const openInstagram = () => {
    window.open('https://www.instagram.com/rsulsolucoes', '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#252853] mb-4">
            Entre em <span className="text-[#df6b12]">Contato</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos prontos para atender suas necessidades técnicas. Fale conosco e descubra nossas soluções
          </p>
        </div>

        <div className="flex justify-center">
          {/* Contact Info */}
          <div className="max-w-md w-full">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-[#252853] mb-6">Informações de Contato</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#252853] mb-1">Telefone/WhatsApp</h4>
                    <p className="text-gray-600">+55 41 98901-5722</p>
                    <p className="text-gray-600">+55 41 3617-0043</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#252853] mb-1">E-mail</h4>
                    <p className="text-gray-600">contato@rsulsolucoes.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Instagram className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#252853] mb-1">Instagram</h4>
                    <button 
                      onClick={openInstagram}
                      className="text-gray-600 hover:text-[#df6b12] transition-colors"
                    >
                      @rsulsolucoes
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#252853] mb-1">Endereço</h4>
                    <p className="text-gray-600">
                      Rodovia dos Minérios, 12630<br />
                      Tranqueira – Almirante Tamandaré-PR
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={openWhatsApp}
                className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
              >
                <MessageCircle className="h-6 w-6" />
                Chamar no WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;