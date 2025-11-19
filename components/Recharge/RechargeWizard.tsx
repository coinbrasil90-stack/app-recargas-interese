import React, { useState, useEffect } from 'react';
import { Smartphone, Tv, Gamepad2, CreditCard, CheckCircle2, ChevronRight, SmartphoneCharging, Tag, Copy, Check, FileText } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { ReceiptModal } from '../ui/ReceiptModal';
import { 
    MOCK_PROVIDERS, 
    RECHARGE_AMOUNTS, 
    PROVIDER_PACKAGES,
    formatCurrency, 
    formatPhone, 
    RechargeCategory,
    RechargePackage,
    isValidMobileNumber,
    validateEmail
} from '../../types';

interface RechargeWizardProps {
  onStart?: () => void;
}

export const RechargeWizard: React.FC<RechargeWizardProps> = ({ onStart }) => {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<RechargeCategory | null>(null);
  const [identifier, setIdentifier] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<RechargePackage | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [validating, setValidating] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  
  // State for Receipt
  const [receiptData, setReceiptData] = useState<any>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const PIX_CODE = "00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-426614174000520400005303986540";

  const handleCategorySelect = (cat: RechargeCategory) => {
    setCategory(cat);
    setStep(2);
    if (onStart) onStart();
  };

  const handleIdentifierChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Simple mask for phone
    let val = e.target.value; // Don't strip non-digits immediately for emails
    
    if (category === RechargeCategory.MOBILE) {
        val = val.replace(/\D/g, '');
        if (val.length > 11) val = val.slice(0, 11);
        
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
    setValidationError(null); // Clear errors on change
  };

  const handleStep2Next = () => {
      setValidationError(null);
      
      if (category === RechargeCategory.MOBILE) {
          if (!isValidMobileNumber(identifier)) {
              setValidationError("Número inválido. Verifique o DDD e o formato.");
              return;
          }

          // Mock Validation for Operator
          setValidating(true);
          setTimeout(() => {
              // Mock Rule: If number ends in 000, pretend it's wrong operator
              const rawNum = identifier.replace(/\D/g, '');
              if (rawNum.endsWith('000')) {
                  setValidationError(`Este número não parece ser da operadora ${MOCK_PROVIDERS.find(p=>p.id===selectedProvider)?.name}. Verifique e tente novamente.`);
                  setValidating(false);
                  return;
              }
              setValidating(false);
              setStep(3);
          }, 1500);
      } else {
          // Validation for non-mobile categories (Streaming, Games, Transport)
          
          // 1. Streaming and Transport usually require a valid Email
          if (category === RechargeCategory.STREAMING || category === RechargeCategory.TRANSPORT) {
              if (!validateEmail(identifier)) {
                  setValidationError("Por favor, informe um e-mail válido para este serviço.");
                  return;
              }
          }
          // 2. Games might use Email OR ID
          else if (category === RechargeCategory.GAMES) {
              // If it contains '@', assume user intended to type an email and validate format
              if (identifier.includes('@')) {
                  if (!validateEmail(identifier)) {
                      setValidationError("Formato de e-mail inválido.");
                      return;
                  }
              } else {
                  // If no '@', treat as Game ID - check minimum length
                  if (identifier.length < 4) {
                      setValidationError("ID da conta muito curto.");
                      return;
                  }
              }
          } 
          // Fallback for any other category
          else {
              if (identifier.length < 5) {
                 setValidationError("Identificador muito curto.");
                 return;
              }
          }

          setStep(3);
      }
  };

  const processRecharge = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Generate Receipt Data
      const userUser = localStorage.getItem('userName') || 'Cliente Visitante';
      const providerName = MOCK_PROVIDERS.find(p => p.id === selectedProvider)?.name || 'Serviço';
      
      const newReceipt = {
         id: Math.floor(Math.random() * 1000000).toString(),
         provider: providerName,
         type: category || 'Recarga',
         value: selectedPackage?.cost || 0,
         date: new Date().toLocaleString('pt-BR'),
         status: 'Aprovado',
         method: 'Pix',
         buyerName: userUser,
         buyerIdentifier: identifier
      };

      setReceiptData(newReceipt);
      setLoading(false);
      setSuccess(true);
      
      // Automatically open receipt
      setTimeout(() => setShowReceipt(true), 500);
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
    setValidationError(null);
    setReceiptData(null);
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
      <div className="bg-neon-card p-8 rounded-3xl border-rgb text-center animate-in fade-in zoom-in duration-300 shadow-2xl">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} className="text-neon" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Recarga Realizada!</h2>
        <p className="text-gray-400 mb-6">Seus créditos estarão disponíveis em alguns instantes.</p>
        <div className="bg-black/50 p-4 rounded-lg mb-6 text-left space-y-3">
          <div className="flex justify-between items-center border-b border-gray-800 pb-2">
            <span className="text-gray-500">Operadora</span>
            <span className="text-white capitalize font-medium">{MOCK_PROVIDERS.find(p => p.id === selectedProvider)?.name || selectedProvider}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-800 pb-2">
            <span className="text-gray-500">Identificador</span>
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
        
        <div className="flex flex-col gap-3">
            <Button onClick={() => setShowReceipt(true)} variant="outline" className="w-full">
                <FileText size={18} className="mr-2" /> Ver Comprovante Completo
            </Button>
            <Button onClick={reset} className="w-full">
                Nova Recarga
            </Button>
        </div>

        <ReceiptModal 
            data={receiptData} 
            isOpen={showReceipt} 
            onClose={() => setShowReceipt(false)} 
        />
      </div>
    );
  }

  return (
    <div className="bg-neon-card rounded-3xl border-rgb shadow-2xl overflow-hidden">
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
            <h2 className="text-xl md:text-2xl font-bold text-white">O que você quer recarregar?</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
              <button
                onClick={() => handleCategorySelect(RechargeCategory.MOBILE)}
                className="group p-4 md:p-6 bg-neon-surface border border-gray-700 rounded-xl hover:border-neon hover:bg-neon-dim/10 transition-all duration-150 active:scale-95 active:bg-neon/20 active:border-neon flex flex-col items-center gap-2 md:gap-3 text-center"
              >
                <div className="p-3 md:p-4 bg-gray-800 rounded-full group-hover:bg-neon group-hover:text-black transition-colors text-gray-300 group-active:bg-neon group-active:text-black">
                  <Smartphone size={24} className="md:w-8 md:h-8" />
                </div>
                <span className="font-semibold text-sm md:text-lg">Celular</span>
                <span className="text-xs md:text-sm text-gray-500 hidden sm:block">Vivo, Claro, Tim</span>
              </button>
              
              <button
                onClick={() => handleCategorySelect(RechargeCategory.STREAMING)}
                className="group p-4 md:p-6 bg-neon-surface border border-gray-700 rounded-xl hover:border-neon hover:bg-neon-dim/10 transition-all duration-150 active:scale-95 active:bg-neon/20 active:border-neon flex flex-col items-center gap-2 md:gap-3 text-center"
              >
                <div className="p-3 md:p-4 bg-gray-800 rounded-full group-hover:bg-neon group-hover:text-black transition-colors text-gray-300 group-active:bg-neon group-active:text-black">
                  <Tv size={24} className="md:w-8 md:h-8" />
                </div>
                <span className="font-semibold text-sm md:text-lg">Streaming</span>
                <span className="text-xs md:text-sm text-gray-500 hidden sm:block">Netflix, Spotify, Uber</span>
              </button>

              <button
                onClick={() => handleCategorySelect(RechargeCategory.GAMES)}
                className="group p-4 md:p-6 bg-neon-surface border border-gray-700 rounded-xl hover:border-neon hover:bg-neon-dim/10 transition-all duration-150 active:scale-95 active:bg-neon/20 active:border-neon flex flex-col items-center gap-2 md:gap-3 text-center"
              >
                <div className="p-3 md:p-4 bg-gray-800 rounded-full group-hover:bg-neon group-hover:text-black transition-colors text-gray-300 group-active:bg-neon group-active:text-black">
                  <Gamepad2 size={24} className="md:w-8 md:h-8" />
                </div>
                <span className="font-semibold text-sm md:text-lg">Games</span>
                <span className="text-xs md:text-sm text-gray-500 hidden sm:block">FreeFire, Google Play</span>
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
              placeholder={category === RechargeCategory.MOBILE ? "(11) 99999-9999" : category === RechargeCategory.GAMES ? "ID do Jogador ou Email" : "seu@email.com"}
              value={identifier}
              onChange={handleIdentifierChange}
              icon={category === RechargeCategory.MOBILE ? <Smartphone size={20} /> : <CreditCard size={20} />}
              className="text-lg"
              error={validationError || undefined}
              type={category === RechargeCategory.MOBILE ? "tel" : "text"}
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Selecione a Operadora</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                {MOCK_PROVIDERS.filter(p => p.category === category).map((provider) => (
                  <button
                    key={provider.id}
                    onClick={() => {
                        setSelectedProvider(provider.id);
                        setSelectedPackage(null); // Reset package if provider changes
                        setValidationError(null);
                    }}
                    className={`
                      p-3 md:p-4 rounded-xl border transition-all duration-200 active:scale-95 flex flex-col items-center justify-center gap-2 md:gap-3 font-medium
                      ${selectedProvider === provider.id 
                        ? 'bg-neon/20 border-neon text-neon ring-2 ring-neon shadow-[0_0_20px_rgba(40,167,69,0.4)]' 
                        : 'bg-neon-surface border-gray-700 hover:bg-gray-800 hover:border-neon/50 text-gray-300'}
                    `}
                  >
                    <span className={`w-3 h-3 md:w-4 md:h-4 rounded-full ${provider.colors} ${selectedProvider === provider.id ? 'animate-pulse' : ''}`}></span>
                    <span className="text-sm md:text-lg">{provider.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Button 
                className="w-full" 
                disabled={!identifier || !selectedProvider || validating}
                isLoading={validating}
                loadingText="Verificando Operadora..."
                onClick={handleStep2Next}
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
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {getPackages().map((pkg, idx) => {
                 const isDiscounted = pkg.faceValue > pkg.cost;
                 return (
                    <button
                      key={idx}
                      onClick={() => setSelectedPackage(pkg)}
                      className={`
                        relative p-3 md:p-4 rounded-xl border text-left transition-all duration-200 active:scale-95 group
                        ${selectedPackage?.faceValue === pkg.faceValue 
                          ? 'bg-neon/10 border-neon shadow-[0_0_15px_rgba(40,167,69,0.4)] ring-1 ring-neon' 
                          : 'bg-neon-surface border-gray-700 hover:border-neon/50 active:bg-neon/5'}
                      `}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">Receba</span>
                        {isDiscounted && (
                             <span className="bg-neon text-black text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Tag size={12} /> OFERTA
                             </span>
                        )}
                      </div>
                      
                      <div className="text-xl md:text-2xl font-bold text-white mb-2">
                        {formatCurrency(pkg.faceValue)}
                      </div>
                      
                      <div className="flex items-center gap-2 pt-2 border-t border-gray-700/50 mt-2">
                         <span className="text-gray-400 text-xs md:text-sm">Você paga:</span>
                         <span className={`text-lg md:text-xl font-bold ${isDiscounted ? 'text-neon' : 'text-white'}`}>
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
                loadingText="Confirmando Pagamento..."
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