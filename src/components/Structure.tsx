import React from 'react';
import { MapPin, Wrench, Thermometer, Monitor, Recycle } from 'lucide-react';

const Structure = () => {
  const structureItems = [
    {
      icon: MapPin,
      title: 'Localização Estratégica',
      description: 'Oficina com acesso facilitado na Rodovia dos Minérios para atendimento ágil'
    },
    {
      icon: Wrench,
      title: 'Equipamentos Modernos',
      description: 'Equipamentos para manutenção e testes de motores elétricos'
    },
    {
      icon: Thermometer,
      title: 'Estufa Controlada',
      description: 'Estufa de impregnação e cura com temperatura controlada para qualidade superior'
    },
    {
      icon: Monitor,
      title: 'Sistema Informatizado',
      description: 'Sistema informatizado de ordens de serviço e rastreabilidade completa'
    },
    {
      icon: Recycle,
      title: 'Tratamento Ambiental',
      description: 'Área de pintura e lavação com tratamento de resíduos ambientais'
    }
  ];

  return (
    <section id="structure" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#252853] mb-4">
            Estrutura e <span className="text-[#df6b12]">Capacidade</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Infraestrutura completa e tecnologia de ponta para atender às demandas mais exigentes da indústria
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {structureItems.slice(0, 4).map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="bg-gray-50 hover:bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-[#df6b12]/20">
                <div className="flex items-start gap-6">
                  <div className="bg-gradient-to-r from-[#df6b12] to-[#e87821] w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 shadow-lg">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#252853] mb-3">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mb-16">
          <div className="bg-gray-50 hover:bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-[#df6b12]/20 max-w-md">
            <div className="flex items-start gap-6">
              <div className="bg-gradient-to-r from-[#df6b12] to-[#e87821] w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 shadow-lg">
                <Recycle className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#252853] mb-3">Tratamento Ambiental</h3>
                <p className="text-gray-600 leading-relaxed">Área de pintura e lavação com tratamento de resíduos ambientais</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#252853] to-[#2d3167] rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Capacidade Técnica <span className="text-[#df6b12]">Diferenciada</span>
          </h3>
          <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto">
            Nossa estrutura foi desenvolvida para oferecer soluções completas, desde diagnósticos avançados até reparos complexos
          </p>
          <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-4xl font-bold text-[#df6b12] mb-2">24h</div>
              <div className="text-white">Atendimento emergencial</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#df6b12] mb-2">100%</div>
              <div className="text-white">Controle de qualidade</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Structure;