
import React, { useState } from 'react';
import { RechargeWizard } from '../components/Recharge/RechargeWizard';
import { ShieldCheck, Clock, Zap, Tv, Gamepad2, Car, Music, ShoppingCart, Play, Smartphone } from 'lucide-react';
import { MOCK_PROVIDERS, RechargeCategory } from '../types';

export const Home = () => {
  const [wizardStarted, setWizardStarted] = useState(false);

  // Filtrar apenas serviços que não são de celular para a nova seção
  const otherServices = MOCK_PROVIDERS.filter(p => p.category !== RechargeCategory.MOBILE);

  // Helper para renderizar ícone baseado na string do mock
  const getProviderIcon = (logoName: string) => {
    switch (logoName) {
      case 'tv': return <Tv size={24} />;
      case 'gamepad-2': return <Gamepad2 size={24} />;
      case 'car': return <Car size={24} />;
      case 'music': return <Music size={24} />;
      case 'shopping-cart': return <ShoppingCart size={24} />;
      case 'play': return <Play size={24} />;
      default: return <Zap size={24} />;
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full border border-neon/30 bg-neon/10 text-neon text-sm font-semibold mb-4">
            ⚡ Recarga via Pix em 10 segundos
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
            Nunca fique sem <br />
            <span className="text-neon drop-shadow-[0_0_15px_rgba(40,167,69,0.5)]">Créditos e Diversão</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            A plataforma oficial para recarregar seu celular, jogos e streaming. 
            Sem filas, sem taxas escondidas e com cashback imediato.
          </p>
        </div>
      </section>

      {/* Main Action Area */}
      <section className="max-w-3xl mx-auto px-4 -mt-12 relative z-20">
        <RechargeWizard onStart={() => setWizardStarted(true)} />
      </section>

      {/* Nova Seção de Serviços (Layout de Baixo) */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-8">
        <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-1 bg-neon rounded-full"></div>
            <h2 className="text-2xl font-bold text-white">Explore outros serviços</h2>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {otherServices.map((provider) => (
            <div 
              key={provider.id}
              className="group relative overflow-hidden bg-neon-card border border-gray-800 hover:border-neon/50 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
              
              <div className="flex flex-col items-center text-center gap-3 relative z-10">
                <div className={`p-3 rounded-full ${provider.colors} text-white shadow-lg mb-1`}>
                   {getProviderIcon(provider.logo)}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm md:text-base">{provider.name}</h3>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mt-1">{provider.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features - Hidden when wizard starts as requested */}
      {!wizardStarted && (
        <section className="max-w-6xl mx-auto px-4 py-12 animate-in fade-in duration-500">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-neon-card rounded-xl border-rgb hover:border-neon/50 transition-colors">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-neon mb-4">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Disponível 24/7</h3>
              <p className="text-gray-400">
                Recarregue a qualquer hora do dia ou da noite. O sistema processa seu pedido automaticamente.
              </p>
            </div>
            <div className="p-6 bg-neon-card rounded-xl border-rgb hover:border-neon/50 transition-colors">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-neon mb-4">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Pix Automático</h3>
              <p className="text-gray-400">
                Pagamento aprovado na hora. Sem esperar compensação bancária ou validações demoradas.
              </p>
            </div>
            <div className="p-6 bg-neon-card rounded-xl border-rgb hover:border-neon/50 transition-colors">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-neon mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">100% Seguro</h3>
              <p className="text-gray-400">
                Conexão criptografada e parceria oficial com as principais operadoras do Brasil.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
