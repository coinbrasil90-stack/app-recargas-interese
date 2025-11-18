import React, { useState, useEffect } from 'react';
import { Smartphone, Tv, Gamepad2, CreditCard, CheckCircle2, ChevronRight, SmartphoneCharging, Tag, Copy, Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { 
    MOCK_PROVIDERS, 
    RECHARGE_AMOUNTS, 
    PROVIDER_PACKAGES,
    formatCurrency, 
    formatPhone, 
    RechargeCategory,
    RechargePackage 
} from '../../types';

export const RechargeWizard = () => {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<RechargeCategory | null>(null);
  const [identifier, setIdentifier] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<RechargePackage | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const PIX_CODE = "00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-426614174000520400005303986540";

  const handleIdentifierChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Simple mask for phone
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 11) val = val.slice(0, 11);
    
    if (category === RechargeCategory.MOBILE) {
        // Apply phone mask logic visual only
        if (val.length > 10) {
            val = val.replace(/^(\d\d)(\d{5})(\d{4}).*/, "($1) $2-$3");
        } else if (val.length > 5) {
            val = val.replace(/^(\d\d)(\d{4})(\d{0,4}).*/, "($1) $2-$3");
        } else if (val.length > 2) {
            val = val.replace(/^(\d\d)(\d{0,5}).*/, "($1) $2");
        }
    }
    setIdentifier(val);
  };

  const processRecharge = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  const handleCopyPix = () => {
    navigator.clipboard.writeText(PIX_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const reset = () => {
    setStep(1);
    setCategory(null);
    setIdentifier('');
    setSelectedProvider(null);
    setSelectedPackage(null);
    setSuccess(false);
  };

  // Helper to get available packages based on provider
  const getPackages = (): RechargePackage[] => {
    if (selectedProvider && PROVIDER_PACKAGES[selectedProvider]) {
        return PROVIDER_PACKAGES[selectedProvider];
    }
    // Default generic amounts where cost = faceValue
    return RECHARGE_AMOUNTS.map(val => ({ faceValue: val, cost: val }));
  };

  if (success) {
    return (
      <div className="bg-neon-card p-8 rounded-2xl border border-green-900 text-center animate-in fade-in zoom-in duration-300">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} className="text-neon" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Recarga Realizada!</h2>
        <p className="text-gray-400 mb-6">Seus créditos estarão disponíveis em alguns instantes.</p>
        <div className="bg-black/50 p-4 rounded-lg mb-6 text-left space-y-3">
          <div className="flex justify-between items-center border-b border-gray-800 pb-2">
            <span className="text-gray-500">Operadora</span>
            <span className="text-white capitalize font-medium">{selectedProvider}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-800 pb-2">
            <span className="text-gray-500">Número/ID</span>
            <span className="text-white font-mono">{identifier}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-800 pb-2">
            <span className="text-gray-500">Crédito Recebido</span>
            <span className="text-white font-bold">{selectedPackage && formatCurrency(selectedPackage.faceValue)}</span>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-gray-500">Valor Pago</span>
            <span className="text-neon font-bold text-lg">{selectedPackage && formatCurrency(selectedPackage.cost)}</span>
          </div>
        </div>
        <Button onClick={reset} className="w-full">Nova Recarga</Button>
      </div>
    );
  }

  return (
    <div className="bg-neon-card rounded-2xl border border-gray-800 shadow-2xl overflow-hidden">
      {/* Progress Bar */}
      <div className="h-2 bg-gray-800 w-full">
        <div 
          className="h-full bg-neon transition-all duration-500 shadow-[0_0_10px_#28a745]"
          style={{ width: `${(step / 4) * 100}%` }}
        ></div>
      </div>

      <div className="p-6 md:p-8">
        {/* Step 1: Category */}
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <h2 className="text-2xl font-bold text-white">O que você quer recarregar?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => { setCategory(RechargeCategory.MOBILE); setStep(2); }}
                className="group p-6 bg-neon-surface border border-gray-700 rounded-xl hover:border-neon hover:bg-neon-dim/10 transition-all flex flex-col items-center gap-3 text-center"
              >
                <div className="p-4 bg-gray-800 rounded-full group-hover:bg-neon group-hover:text-black transition-colors text-gray-300">
                  <Smartphone size={32} />
                </div>
                <span className="font-semibold text-lg">Celular</span>
                <span className="text-sm text-gray-500">Vivo, Claro, Tim, Oi</span>
              </button>
              
              <button
                onClick={() => { setCategory(RechargeCategory.STREAMING); setStep(2); }}
                className="group p-6 bg-neon-surface border border-gray-700 rounded-xl hover:border-neon hover:bg-neon-dim/10 transition-all flex flex-col items-center gap-3 text-center"
              >
                <div className="p-4 bg-gray-800 rounded-full group-hover:bg-neon group-hover:text-black transition-colors text-gray-300">
                  <Tv size={32} />
                </div>
                <span className="font-semibold text-lg">Streaming</span>
                <span className="text-sm text-gray-500">Netflix, Spotify, Uber</span>
              </button>

              <button
                onClick={() => { setCategory(RechargeCategory.GAMES); setStep(2); }}
                className="group p-6 bg-neon-surface border border-gray-700 rounded-xl hover:border-neon hover:bg-neon-dim/10 transition-all flex flex-col items-center gap-3 text-center"
              >
                <div className="p-4 bg-gray-800 rounded-full group-hover:bg-neon group-hover:text-black transition-colors text-gray-300">
                  <Gamepad2 size={32} />
                </div>
                <span className="font-semibold text-lg">Games</span>
                <span className="text-sm text-gray-500">FreeFire, Google Play</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Identifier & Provider */}
        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="flex items-center gap-2 text-gray-400 mb-2 cursor-pointer hover:text-white transition-colors" onClick={() => setStep(1)}>
               <span>&larr; Voltar</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Informe os dados</h2>
            
            <Input
              label={category === RechargeCategory.MOBILE ? "Número do Celular com DDD" : "E-mail ou ID da Conta"}
              placeholder={category === RechargeCategory.MOBILE ? "(11) 99999-9999" : "exemplo@email.com"}
              value={identifier}
              onChange={handleIdentifierChange}
              icon={category === RechargeCategory.MOBILE ? <Smartphone size={20} /> : <UserIcon size={20} />}
              className="text-lg"
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Selecione a Operadora</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {MOCK_PROVIDERS.filter(p => p.category === category).map((provider) => (
                  <button
                    key={provider.id}
                    onClick={() => {
                        setSelectedProvider(provider.id);
                        setSelectedPackage(null); // Reset package if provider changes
                    }}
                    className={`
                      p-3 rounded-lg border transition-all flex items-center justify-center gap-2 font-medium
                      ${selectedProvider === provider.id 
                        ? 'bg-neon/20 border-neon text-neon' 
                        : 'bg-neon-surface border-gray-700 hover:bg-gray-800 text-gray-300'}
                    `}
                  >
                    <span className={`w-3 h-3 rounded-full ${provider.colors}`}></span>
                    {provider.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Button 
                className="w-full" 
                disabled={!identifier || !selectedProvider}
                onClick={() => setStep(3)}
              >
                Continuar <ChevronRight size={18} className="ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Amount Selection */}
        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="flex items-center gap-2 text-gray-400 mb-2 cursor-pointer hover:text-white transition-colors" onClick={() => setStep(2)}>
               <span>&larr; Voltar</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Escolha o valor</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {getPackages().map((pkg, idx) => {
                 const isDiscounted = pkg.faceValue > pkg.cost;
                 return (
                    <button
                      key={idx}
                      onClick={() => setSelectedPackage(pkg)}
                      className={`
                        relative p-4 rounded-xl border text-left transition-all group
                        ${selectedPackage?.faceValue === pkg.faceValue 
                          ? 'bg-neon/10 border-neon shadow-[0_0_15px_rgba(40,167,69,0.2)]' 
                          : 'bg-neon-surface border-gray-700 hover:border-neon/50'}
                      `}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-400 text-sm font-medium uppercase tracking-wider">Receba</span>
                        {isDiscounted && (
                             <span className="bg-neon text-black text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Tag size={12} /> OFERTA
                             </span>
                        )}
                      </div>
                      
                      <div className="text-2xl font-bold text-white mb-2">
                        {formatCurrency(pkg.faceValue)}
                      </div>
                      
                      <div className="flex items-center gap-2 pt-2 border-t border-gray-700/50 mt-2">
                         <span className="text-gray-400 text-sm">Você paga:</span>
                         <span className={`text-xl font-bold ${isDiscounted ? 'text-neon' : 'text-white'}`}>
                            {formatCurrency(pkg.cost)}
                         </span>
                      </div>

                      {/* Visual Selection Indicator */}
                      <div className={`absolute inset-0 border-2 rounded-xl pointer-events-none transition-opacity duration-200 ${selectedPackage?.faceValue === pkg.faceValue ? 'border-neon opacity-100' : 'border-transparent opacity-0'}`}></div>
                    </button>
                );
              })}
            </div>

             <div className="pt-4">
              <Button 
                className="w-full" 
                disabled={!selectedPackage}
                onClick={() => setStep(4)}
              >
                Ir para Pagamento <ChevronRight size={18} className="ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Payment */}
        {step === 4 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
             <div className="flex items-center gap-2 text-gray-400 mb-2 cursor-pointer hover:text-white transition-colors" onClick={() => setStep(3)}>
               <span>&larr; Voltar</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Pagamento via Pix</h2>
            
            {/* Order Summary */}
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800 mb-2">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Recarga de:</span>
                    <span className="text-white font-bold text-lg">{selectedPackage && formatCurrency(selectedPackage.faceValue)}</span>
                </div>
                 <div className="flex justify-between items-center">
                    <span className="text-gray-400">Valor a pagar:</span>
                    <span className="text-neon font-bold text-xl">{selectedPackage && formatCurrency(selectedPackage.cost)}</span>
                </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl flex flex-col items-center justify-center">
              <div className="w-48 h-48 bg-gray-900 rounded-lg flex items-center justify-center mb-4 border-2 border-black relative overflow-hidden">
                 {/* Mock QR Code Visual */}
                 <div className="w-40 h-40 bg-white grid grid-cols-5 grid-rows-5 gap-1 p-1">
                    {[...Array(25)].map((_, i) => (
                        <div key={i} className={`bg-black ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`}></div>
                    ))}
                 </div>
              </div>
              <p className="text-black font-bold text-lg mb-1">Pagar: {selectedPackage && formatCurrency(selectedPackage.cost)}</p>
              <p className="text-gray-600 text-sm text-center max-w-xs">
                Escaneie o QR Code acima ou copie o código abaixo para pagar.
              </p>
            </div>

            <div className="flex gap-2">
              <div className="flex-1 bg-neon-surface border border-gray-700 rounded-lg px-4 py-3 text-gray-400 truncate font-mono text-sm">
                {PIX_CODE}
              </div>
              <Button variant={copied ? "primary" : "secondary"} onClick={handleCopyPix} className="min-w-[100px]">
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span className="ml-2">{copied ? 'Copiado!' : 'Copiar'}</span>
              </Button>
            </div>

            <div className="pt-4">
              <Button 
                className="w-full" 
                onClick={processRecharge}
                isLoading={loading}
                size="lg"
              >
                Confirmar Pagamento
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const UserIcon = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);