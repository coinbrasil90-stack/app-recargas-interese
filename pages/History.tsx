import React, { useState } from 'react';
import { CheckCircle2, Clock, Smartphone, Tv, Gamepad2, Filter, Download, Car, CreditCard, QrCode, FileText } from 'lucide-react';
import { formatCurrency } from '../types';
import { ReceiptModal } from '../components/ui/ReceiptModal';

// Dados mockados baseados no Dashboard + extras
const historyData = [
  { id: 1, type: 'Celular', provider: 'Vivo', value: 30.00, date: 'Hoje, 14:30', status: 'Concluído', method: 'Pix' },
  { id: 2, type: 'Streaming', provider: 'Netflix', value: 50.00, date: 'Ontem, 09:15', status: 'Concluído', method: 'Pix' },
  { id: 3, type: 'Games', provider: 'Free Fire', value: 20.00, date: '12/06/2024', status: 'Concluído', method: 'Pix' },
  { id: 4, type: 'Celular', provider: 'Tim', value: 15.00, date: '10/06/2024', status: 'Concluído', method: 'Pix' },
  { id: 5, type: 'Streaming', provider: 'Spotify', value: 21.90, date: '05/06/2024', status: 'Concluído', method: 'Cartão' },
  { id: 6, type: 'Transporte', provider: 'Uber', value: 50.00, date: '01/06/2024', status: 'Concluído', method: 'Pix' },
];

const getIcon = (type: string) => {
    switch(type) {
        case 'Celular': return <Smartphone size={20} />;
        case 'Streaming': return <Tv size={20} />;
        case 'Games': return <Gamepad2 size={20} />;
        case 'Transporte': return <Car size={20} />;
        default: return <Clock size={20} />;
    }
};

const getPaymentMethodDisplay = (method: string) => {
    if (method === 'Pix') {
        return (
            <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-neon/10 text-neon">
                    <QrCode size={16} />
                </div>
                <span className="text-white font-medium">Pix</span>
            </div>
        );
    }
    if (method === 'Cartão') {
        return (
             <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-purple-500/10 text-purple-400">
                    <CreditCard size={16} />
                </div>
                <span className="text-white font-medium">Cartão</span>
            </div>
        );
    }
    return <span className="text-sm text-gray-400">{method}</span>;
};

export const History = () => {
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold text-white">Histórico de Pedidos</h1>
                <p className="text-gray-400">Visualize todas as suas recargas e pagamentos.</p>
            </div>
             <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-neon-surface border-rgb rounded-lg text-gray-300 hover:text-white transition-colors">
                    <Filter size={18} /> <span className="hidden sm:inline">Filtrar</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-neon-surface border-rgb rounded-lg text-gray-300 hover:text-white transition-colors">
                    <Download size={18} /> <span className="hidden sm:inline">Exportar</span>
                </button>
            </div>
        </div>

        <div className="bg-neon-card border-rgb rounded-xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="bg-gray-900/50 border-b border-gray-800 text-xs sm:text-sm uppercase text-gray-500 font-medium">
                            <th className="p-4 sm:p-6">Serviço</th>
                            <th className="p-4 sm:p-6">Data</th>
                            <th className="p-4 sm:p-6">Método</th>
                            <th className="p-4 sm:p-6">Status</th>
                            <th className="p-4 sm:p-6 text-right">Valor</th>
                            <th className="p-4 sm:p-6 text-center">Comprovante</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {historyData.map((item) => (
                            <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4 sm:p-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-xl bg-gray-800 text-gray-400 group-hover:bg-neon/10 group-hover:text-neon transition-colors`}>
                                            {getIcon(item.type)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white">{item.provider}</p>
                                            <p className="text-xs sm:text-sm text-gray-500">{item.type}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4 sm:p-6 text-gray-300 text-sm">
                                    {item.date}
                                </td>
                                <td className="p-4 sm:p-6 text-gray-300 text-sm">
                                    {getPaymentMethodDisplay(item.method)}
                                </td>
                                <td className="p-4 sm:p-6">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-500/10 text-green-400 border border-green-500/20">
                                        <CheckCircle2 size={12} /> {item.status}
                                    </span>
                                </td>
                                <td className="p-4 sm:p-6 text-right">
                                    <p className="font-bold text-white text-lg">{formatCurrency(item.value)}</p>
                                </td>
                                <td className="p-4 sm:p-6 text-center">
                                    <button 
                                        onClick={() => setSelectedReceipt(item)}
                                        className="p-2 rounded-lg text-gray-400 hover:text-neon hover:bg-neon/10 transition-all"
                                        title="Ver Comprovante"
                                    >
                                        <FileText size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {historyData.length === 0 && (
                 <div className="p-12 text-center text-gray-500">
                    <Clock size={48} className="mx-auto mb-4 opacity-20" />
                    <p>Nenhuma transação encontrada.</p>
                 </div>
            )}
        </div>

        <ReceiptModal 
            data={selectedReceipt} 
            isOpen={!!selectedReceipt} 
            onClose={() => setSelectedReceipt(null)} 
        />
    </div>
  );
};