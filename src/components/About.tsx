import React from 'react';
import { Award, Users, FileText, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#252853] mb-6">
              Quem <span className="text-[#df6b12]">Somos</span>
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              A Rsul Soluções é especializada em manutenção preditiva e manutenção em motores elétricos. Entregamos serviços com rigor técnico, qualificação e equipamentos de ponta, garantindo diagnósticos assertivos e correções eficientes em campo. Nosso foco é aumentar a confiabilidade, reduzir paradas e prolongar a vida útil dos ativos dos clientes.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#252853] mb-1">Engenharia aplicada</h3>
                  <p className="text-sm text-gray-600">e equipe certificada</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#252853] mb-1">Instrumentação</h3>
                  <p className="text-sm text-gray-600">e métodos atualizados</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#252853] mb-1">Relatórios claros</h3>
                  <p className="text-sm text-gray-600">e orientados a ação</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#df6b12] w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#252853] mb-1">Atendimento ágil</h3>
                  <p className="text-sm text-gray-600">e consultivo</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://i.ibb.co/yvqDWLy/Imagem-do-Whats-App-de-2025-08-27-s-17-12-18-c4bdb0e8.jpg"
              alt="Rsul Soluções - Equipamentos industriais"
              className="rounded-2xl shadow-xl w-full h-auto object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#df6b12] text-white p-6 rounded-2xl shadow-lg">
              <p className="text-2xl font-bold">15+</p>
              <p className="text-sm">Anos de Experiência</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;