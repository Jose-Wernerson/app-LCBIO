import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { mockData } from './mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src={mockData.company.logo} 
                alt={mockData.company.name}
                className="h-12 w-auto bg-white rounded-lg p-2"
              />
              <div>
                <h3 className="text-xl font-bold text-white">{mockData.company.name}</h3>
                <p className="text-emerald-400">Serviços Ambientais</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              {mockData.company.mission}. Especialistas em consultoria ambiental desde {mockData.company.founded}.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <a 
                  href={`mailto:${mockData.founder.email}`}
                  className="text-gray-300 hover:text-emerald-400 transition-colors duration-200"
                >
                  {mockData.founder.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div className="flex items-center space-x-2">
                  <a 
                    href={`tel:${mockData.founder.phone.replace(/\D/g, '')}`}
                    className="text-gray-300 hover:text-emerald-400 transition-colors duration-200"
                  >
                    {mockData.founder.phone}
                  </a>
                  <a
                    href={`https://wa.me/5516991746495?text=Olá! Gostaria de saber mais sobre os serviços da LCBio.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-500 hover:bg-green-600 text-white p-1 rounded transition-all duration-200 transform hover:scale-110"
                    title="WhatsApp"
                  >
                    <MessageCircle className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-gray-300">{mockData.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Links Rápidos</h4>
            <nav className="space-y-3">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('sobre')}
                className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200"
              >
                Sobre Nós
              </button>
              <button 
                onClick={() => scrollToSection('servicos')}
                className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200"
              >
                Serviços
              </button>
              <button 
                onClick={() => scrollToSection('clientes')}
                className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200"
              >
                Clientes
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200"
              >
                Contato
              </button>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Nossos Serviços</h4>
            <nav className="space-y-3">
              {mockData.services.slice(0, 4).map((service, index) => (
                <button 
                  key={index}
                  onClick={() => scrollToSection('servicos')}
                  className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-left text-sm"
                >
                  {service.title}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('servicos')}
                className="flex items-center text-emerald-400 hover:text-emerald-300 transition-colors duration-200 text-sm"
              >
                Ver todos os serviços
                <ExternalLink className="w-3 h-3 ml-1" />
              </button>
            </nav>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              <p>&copy; {currentYear} {mockData.company.fullName}. Todos os direitos reservados.</p>
            </div>
            
            <div className="flex items-center space-x-6">
              <p className="text-gray-400 text-sm">
                {mockData.founder.name} - {mockData.founder.title}
              </p>
              <button
                onClick={scrollToTop}
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-full transition-all duration-300 transform hover:scale-110"
                aria-label="Voltar ao topo"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};