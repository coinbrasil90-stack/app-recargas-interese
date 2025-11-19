import React, { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';

interface WelcomeToastProps {
  name: string;
  onClose: () => void;
}

export const WelcomeToast: React.FC<WelcomeToastProps> = ({ name, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger enter animation
    requestAnimationFrame(() => setIsVisible(true));
    
    // Auto dismiss
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for exit animation
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div 
      className={`
        fixed top-20 right-4 md:right-8 z-50 
        transform transition-all duration-500 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}
      `}
    >
      <div className="bg-neon-card border border-neon/50 shadow-[0_0_15px_rgba(40,167,69,0.3)] rounded-xl p-4 flex items-start gap-4 max-w-sm backdrop-blur-md relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute -top-10 -right-10 w-20 h-20 bg-neon/20 blur-[30px] rounded-full"></div>
        
        <div className="bg-neon/10 p-2 rounded-lg text-neon shrink-0">
          <Sparkles size={24} className="animate-pulse" />
        </div>
        
        <div className="flex-1 pr-6">
          <h3 className="text-white font-bold text-lg leading-tight">Bem-vindo(a)!</h3>
          <p className="text-gray-300 text-sm mt-1">
            Olá, <span className="text-neon font-semibold">{name}</span>. <br/>
            Pronto para recarregar hoje?
          </p>
        </div>

        <button 
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="absolute top-2 right-2 text-gray-500 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 h-0.5 bg-neon w-full animate-[width-shrink_4s_linear]"></div>
      </div>
    </div>
  );
};