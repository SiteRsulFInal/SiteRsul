import React from 'react';
import { Shield, Users, Award, CheckCircle } from 'lucide-react';

const Quality = () => {
  const qualityBadges = [
    'Materiais homologados',
    'Procedimentos padronizados', 
    'Equipe qualificada',
    'Relatórios técnicos'
  ];

  return (
    <section id="quality" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#252853] mb-6">
            Qualidade que gera <span className="text-[#df6b12]">confiança</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
            Nosso compromisso é entregar agilidade, segurança e precisão em cada serviço. Processos padronizados, materiais homologados e ferramentas adequadas asseguram um padrão elevado de qualidade e confiabilidade para a sua operação.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {qualityBadges.map((badge, index) => (
              <span 
                key={index}
                className="bg-[#df6b12] text-white px-6 py-3 rounded-full font-semibold text-sm shadow-lg hover:bg-[#c55a0f] transition-colors"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Shield,
              title: 'Materiais Homologados',
              description: 'Utilizamos exclusivamente componentes certificados e de alta qualidade'
            },
            {
              icon: Users,
              title: 'Equipe Qualificada',
              description: 'Profissionais especializados com certificações técnicas atualizadas'
            },
            {
              icon: Award,
              title: 'Procedimentos Padronizados',
              description: 'Processos controlados seguindo normas técnicas rigorosas'
            },
            {
              icon: CheckCircle,
              title: 'Controle de Qualidade',
              description: 'Verificação em cada etapa do processo de manutenção'
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-r from-[#df6b12] to-[#e87821] w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#252853] mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Quality;