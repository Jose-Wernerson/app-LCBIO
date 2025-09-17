import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { mockData } from './mock';

export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/5516991746495?text=Olá! Gostaria de saber mais sobre os serviços da LCBio.`;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 animate-pulse hover:animate-none"
      >
        {/* Mobile: Just icon */}
        <div className="p-4 md:hidden">
          <MessageCircle className="w-6 h-6" />
        </div>
        
        {/* Desktop: Icon + text */}
        <div className="hidden md:flex items-center px-4 py-3">
          <MessageCircle className="w-5 h-5 mr-2" />
          <span className="font-medium">Fale no WhatsApp</span>
        </div>
        
        {/* Green dot indicator */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-300 rounded-full animate-ping"></div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"></div>
      </a>
    </div>
  );
};