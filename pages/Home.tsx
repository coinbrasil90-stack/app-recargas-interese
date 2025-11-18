import React from 'react';
import { RechargeWizard } from '../components/Recharge/RechargeWizard';
import { ShieldCheck, Clock, Zap } from 'lucide-react';

export const Home = () => {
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
        <RechargeWizard />
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-24">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-neon-card rounded-xl border border-gray-800 hover:border-neon/50 transition-colors">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-neon mb-4">
              <Clock size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Disponível 24/7</h3>
            <p className="text-gray-400">
              Recarregue a qualquer hora do dia ou da noite. O sistema processa seu pedido automaticamente.
            </p>
          </div>
          <div className="p-6 bg-neon-card rounded-xl border border-gray-800 hover:border-neon/50 transition-colors">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-neon mb-4">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Pix Automático</h3>
            <p className="text-gray-400">
              Pagamento aprovado na hora. Sem esperar compensação bancária ou validações demoradas.
            </p>
          </div>
          <div className="p-6 bg-neon-card rounded-xl border border-gray-800 hover:border-neon/50 transition-colors">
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
    </div>
  );
};