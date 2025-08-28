import React from 'react';
import { Shield, TrendingDown, Clock, BarChart3, Headphones, CheckCircle } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Shield,
      title: 'Confiabilidade e disponibilidade',
      description: 'dos equipamentos'
    },
    {
      icon: TrendingDown,
      title: 'Redução de custos',
      description: 'e paradas não programadas'
    },
    {
      icon: Clock,
      title: 'Aumento da vida útil',
      description: 'dos ativos'
    },
    {
      icon: BarChart3,
      title: 'Rastreabilidade e transparência',
      description: 'nos resultados'
    },
    {
      icon: Headphones,
      title: 'Atendimento rápido',
      description: 'e personalizado'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#252853] mb-4">
            Benefícios ao <span className="text-[#df6b12]">Cliente</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Resultados práticos que impactam diretamente na eficiência operacional da sua empresa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            if (index < 3) {
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-[#df6b12]/20">
                  <div className="bg-gradient-to-r from-[#df6b12] to-[#e87821] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#252853] mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            }
            return null;
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            if (index >= 3) {
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-[#df6b12]/20">
                  <div className="bg-gradient-to-r from-[#df6b12] to-[#e87821] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#252853] mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Removed old single grid structure */}
        <div className="hidden">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-[#df6b12]/20">
                <div className="bg-gradient-to-r from-[#df6b12] to-[#e87821] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#252853] mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-[#252853] rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">
            Resultados <span className="text-[#df6b12]">Comprovados</span>
          </h3>
          <div className="grid sm:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-[#df6b12] mb-2">95%</div>
              <div className="text-white">Redução de falhas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#df6b12] mb-2">40%</div>
              <div className="text-white">Economia em manutenção</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#df6b12] mb-2">24h</div>
              <div className="text-white">Atendimento emergencial</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;