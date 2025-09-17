import React from 'react';
import { Card, CardContent } from './ui/card';
import { Building2, CheckCircle, Star } from 'lucide-react';
import { mockData } from './mock';

export const ClientsSection = () => {
  return (
    <section id="clientes" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nossos <span className="text-emerald-600">Clientes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Confiança conquistada através de resultados excepcionais e parcerias duradouras.
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Projetos Aprovados</h3>
            <p className="text-gray-600">100% de sucesso em licenciamentos</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-full flex items-center justify-center">
              <Star className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Qualidade Garantida</h3>
            <p className="text-gray-600">Conformidade com legislação vigente</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-full flex items-center justify-center">
              <Building2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Diversidade de Setores</h3>
            <p className="text-gray-600">Experiência em múltiplos segmentos</p>
          </div>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockData.clients.map((client, index) => (
            <Card 
              key={index}
              className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 bg-white border border-gray-200"
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm leading-tight group-hover:text-emerald-600 transition-colors duration-300">
                  {client}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Background Image */}
        <div className="mt-16 relative rounded-2xl overflow-hidden">
          <img 
            src={mockData.images.clients}
            alt="Environmental conservation work"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-emerald-900/80 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Faça Parte dos Nossos Cases de Sucesso
              </h3>
              <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
                Junte-se às empresas que já confiam na nossa expertise para seus desafios ambientais.
              </p>
              <button 
                onClick={() => {
                  const element = document.getElementById('contato');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Solicite uma Proposta
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};