import React from 'react';
import { X, Printer, Share2, CheckCircle2, Zap, User } from 'lucide-react';
import { formatCurrency } from '../../types';
import { Button } from './Button';

interface ReceiptData {
  id: string | number;
  provider: string;
  type: string;
  value: number;
  date: string;
  status: string;
  method?: string;
  buyerName?: string;
  buyerIdentifier?: string;
}

interface ReceiptModalProps {
  data: ReceiptData | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ data, isOpen, onClose }) => {
  if (!isOpen || !data) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Comprovante RecargaOne - ${data.provider}`,
        text: `Comprovante de recarga ${data.provider} no valor de ${formatCurrency(data.value)} realizada em ${data.date}.`,
      }).catch(console.error);
    } else {
      alert('Compartilhamento não suportado neste navegador.');
    }
  };

  // Generate a fake authentication code based on ID
  const authCode = `AUTH-${data.id}-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1000)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white text-black w-full max-w-md rounded-xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="bg-gray-100 p-4 border-b border-dashed border-gray-300 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-black rounded-lg text-neon">
               <Zap size={16} fill="currentColor" />
            </div>
            <span className="font-bold text-lg tracking-tight">Recarga<span className="text-green-600">One</span></span>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-black transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          
          <div className="text-center space-y-1">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="text-xl font-bold">Pagamento Aprovado</h2>
            <p className="text-gray-500 text-sm">{data.date}</p>
          </div>

          <div className="space-y-3 text-sm">
            
            {/* Dados do Comprador - Novo Bloco */}
            {(data.buyerName || data.buyerIdentifier) && (
               <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 mb-2">
                  <div className="flex items-center gap-2 mb-2 text-gray-500 border-b border-gray-200 pb-1">
                    <User size={14} />
                    <span className="text-xs font-bold uppercase">Dados do Pagador</span>
                  </div>
                  <div className="flex justify-between py-1">
                     <span className="text-gray-500">Nome</span>
                     <span className="font-bold text-gray-800">{data.buyerName || 'Cliente'}</span>
                  </div>
                  <div className="flex justify-between py-1">
                     <span className="text-gray-500">Identificador</span>
                     <span className="font-mono text-gray-700">{data.buyerIdentifier}</span>
                  </div>
               </div>
            )}

            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Produto/Serviço</span>
              <span className="font-bold">{data.provider} - {data.type}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Valor Total</span>
              <span className="font-bold text-lg">{formatCurrency(data.value)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Método de Pagamento</span>
              <span className="font-medium">{data.method || 'Pix'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Status</span>
              <span className="font-bold text-green-600 uppercase">{data.status}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">ID da Transação</span>
              <span className="font-mono text-gray-700">#{data.id}</span>
            </div>
          </div>

          {/* Authentication Section */}
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
            <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Autenticação Bancária</p>
            <p className="font-mono text-xs text-gray-600 break-all">{authCode}</p>
          </div>

          {/* Fake Barcode */}
          <div className="pt-2">
             <div className="h-12 w-full bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAFklEQVR4AWP4z8DwHwwDGEB4IBwQAABwQwT8qYd0SwAAAABJRU5ErkJggg==')] bg-repeat-x opacity-80"></div>
             <p className="text-center text-[10px] text-gray-400 mt-1">{authCode.replace(/\D/g, '').slice(0, 20)}</p>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex gap-3">
          <button 
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
          >
            <Printer size={18} /> Imprimir
          </button>
          <button 
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition-colors"
          >
            <Share2 size={18} /> Enviar
          </button>
        </div>

      </div>
    </div>
  );
};