import React from 'react';
import { Card, CardContent } from './ui/card';
import { GraduationCap, Award, Target, Calendar } from 'lucide-react';
import { mockData } from './mock';

export const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sobre a <span className="text-emerald-600">LCBio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Fundada em {mockData.company.founded}, a LCBio é especializada em consultoria ambiental, 
            oferecendo soluções técnicas de alta qualidade com responsabilidade socioambiental.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Company Info */}
          <div className="space-y-8">
            <Card className="p-6 border-l-4 border-l-emerald-500 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <Target className="w-8 h-8 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Nossa Missão</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {mockData.company.mission}. Trabalhamos para que nossos clientes 
                      alcancem seus objetivos de forma sustentável e em conformidade com a legislação.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 border-l-4 border-l-emerald-500 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <Calendar className="w-8 h-8 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Nossa História</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Fundada em {mockData.company.founded}, a LCBio nasceu da visão de oferecer 
                      consultoria ambiental de excelência, combinando conhecimento técnico-científico 
                      com responsabilidade socioambiental.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Founder Profile */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="text-center mb-6">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                <img 
                  src={mockData.images.about}
                  alt={mockData.founder.name}
                  className="w-28 h-28 rounded-full object-cover border-4 border-white"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{mockData.founder.name}</h3>
              <p className="text-emerald-600 font-semibold mb-4">{mockData.founder.title}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <GraduationCap className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700 text-sm">{mockData.founder.degree}</p>
              </div>
              
              <div className="flex items-start space-x-3">
                <Award className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700 text-sm">
                  {mockData.founder.experience} em consultoria ambiental
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <Target className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700 text-sm">{mockData.founder.specialties}</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-gray-600 text-sm text-center">
                "Soluções de alta qualidade alinhadas com a legislação e responsabilidade socioambiental"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};