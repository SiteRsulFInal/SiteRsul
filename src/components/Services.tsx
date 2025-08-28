import React from 'react';
import { Activity, Droplets, Thermometer, Monitor, Target, RotateCw, Wrench, Search, Eye, Settings, AlertTriangle, MessageCircle } from 'lucide-react';

const Services = () => {
  const predictiveServices = [
    { icon: Activity, title: 'Análise de vibrações', description: 'Detecção precoce de falhas em equipamentos rotativos com precisão técnica', image: 'https://i.ibb.co/Zpzx4x4R/Vibra-es.png' },
    { icon: Droplets, title: 'Análise de óleo', description: 'Monitoramento da qualidade e condições dos lubrificantes industriais', image: 'https://i.ibb.co/d0yDm1Yf/2.png' },
    { icon: Thermometer, title: 'Termografia', description: 'Inspeção térmica para identificar pontos quentes e anomalias', image: 'https://i.ibb.co/kVXhyTvx/3.png' },
    { icon: Monitor, title: 'Monitoramento Online', description: 'Acompanhamento contínuo dos ativos críticos em tempo real', image: 'https://i.ibb.co/Df4mgNmN/Monitoramento-online.png' },
    { icon: Target, title: 'Alinhamento a laser', description: 'Precisão no alinhamento de eixos e polias com tecnologia laser', image: 'https://i.ibb.co/gLWdZvx9/5.png' },
    { icon: RotateCw, title: 'Balanceamento em campo', description: 'Correção de desbalanceamentos dinâmicos no local', image: 'https://i.ibb.co/357hnh3t/6.png' },
    { icon: Wrench, title: 'Troca de rolamentos', description: 'Substituição com rolamentos homologados e alta qualidade', image: 'https://i.ibb.co/vC9cGnzR/7.png' },
    { icon: Search, title: 'Ensaios não destrutivos', description: 'Testes END para garantir integridade estrutural', image: 'https://i.ibb.co/Y4NkZQVM/8.png' },
    { icon: Eye, title: 'Supervisão técnica', description: 'Acompanhamento especializado dos processos industriais', image: 'https://i.ibb.co/gb4v7ZyS/9.png' }
  ];

  const electricServices = [
    { icon: Settings, title: 'Rebobinagem', description: 'Materiais Classe F e H 180º com impregnação em estufa controlada' },
    { icon: Wrench, title: 'Manutenção preventiva', description: 'Programas estruturados para evitar falhas e paradas' },
    { icon: AlertTriangle, title: 'Manutenção emergencial', description: 'Atendimento rápido 24h para situações críticas' }
  ];

  const openWhatsApp = () => {
    window.open('https://wa.me/5541989015722?text=Olá%20equipe%20Rsul!%20Quero%20um%20orçamento%20de%20manutenção.', '_blank');
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#252853] mb-4">
            Nossos <span className="text-[#df6b12]">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluções técnicas especializadas para maximizar a confiabilidade e eficiência dos seus equipamentos industriais
          </p>
        </div>

        {/* Manutenção Preditiva */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-[#252853] mb-8 text-center">
            Manutenção <span className="text-[#df6b12]">Preditiva</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {predictiveServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group bg-gray-50 hover:bg-white p-6 rounded-2xl hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-[#df6b12]/20 overflow-hidden">
                  <div className="relative mb-4">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-48 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-[#df6b12] to-[#e87821] w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-[#252853] mb-2">{service.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Manutenção em Motores Elétricos */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-[#252853] mb-8 text-center">
            Manutenção em <span className="text-[#df6b12]">Motores Elétricos</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {electricServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group bg-gray-50 hover:bg-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-[#df6b12]/20">
                  <div className="bg-[#252853] w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-[#252853] mb-2">{service.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={openWhatsApp}
            className="bg-[#df6b12] hover:bg-[#c55a0f] text-white px-10 py-4 rounded-2xl font-bold transition-all transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto"
          >
            <MessageCircle className="h-6 w-6" />
            Solicitar avaliação técnica
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;