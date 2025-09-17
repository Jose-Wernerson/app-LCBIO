import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X, Phone, Mail, MessageCircle } from 'lucide-react';
import { mockData } from './mock';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={mockData.company.logo} 
              alt={mockData.company.name}
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-xl font-bold text-emerald-800">{mockData.company.name}</h1>
              <p className="text-sm text-emerald-600">Serviços Ambientais</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('servicos')}
              className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('clientes')}
              className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium"
            >
              Clientes
            </button>
            <div className="flex items-center space-x-3">
              <a
                href={`https://wa.me/5516991746495?text=Olá! Gostaria de saber mais sobre os serviços da LCBio.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-all duration-200 transform hover:scale-105"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <Button 
                onClick={() => scrollToSection('contato')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
              >
                <Phone className="w-4 h-4 mr-2" />
                Contato
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-left text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium py-2"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('sobre')}
                className="text-left text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium py-2"
              >
                Sobre
              </button>
              <button 
                onClick={() => scrollToSection('servicos')}
                className="text-left text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium py-2"
              >
                Serviços
              </button>
              <button 
                onClick={() => scrollToSection('clientes')}
                className="text-left text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium py-2"
              >
                Clientes
              </button>
              <div className="flex items-center space-x-3 mt-4">
                <a
                  href={`https://wa.me/5516991746495?text=Olá! Gostaria de saber mais sobre os serviços da LCBio.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </a>
                <Button 
                  onClick={() => scrollToSection('contato')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white flex-1"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Contato
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};