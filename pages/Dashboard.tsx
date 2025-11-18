import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid 
} from 'recharts';
import { Wallet, History, ArrowUpRight, Plus, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { formatCurrency } from '../types';

const data = [
  { name: 'Jan', value: 20 },
  { name: 'Fev', value: 35 },
  { name: 'Mar', value: 15 },
  { name: 'Abr', value: 50 },
  { name: 'Mai', value: 30 },
  { name: 'Jun', value: 45 },
];

const recentTransactions = [
  { id: 1, type: 'Celular', provider: 'Vivo', value: 30, date: 'Hoje, 14:30', status: 'Concluído' },
  { id: 2, type: 'Streaming', provider: 'Netflix', value: 50, date: 'Ontem, 09:15', status: 'Concluído' },
  { id: 3, type: 'Games', provider: 'Free Fire', value: 20, date: '12/06', status: 'Concluído' },
];

export const Dashboard = () => {
  const navigate = useNavigate();
  
  // Get first name or fallback
  const rawName = localStorage.getItem('userName') || 'Usuário';
  const firstName = rawName.split(' ')[0];

  const handleAddMoney = () => {
    // Placeholder for future implementation of deposit modal/page
    alert('Funcionalidade de depósito via Pix em desenvolvimento.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Olá, {firstName}</h1>
          <p className="text-gray-400">Bem-vindo de volta ao seu painel.</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => navigate('/admin')} variant="secondary">
            <Shield size={18} className="mr-2" /> Admin
          </Button>
          <Button onClick={() => navigate('/')}>
            <Plus size={18} className="mr-2" /> Nova Recarga
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Balance Card */}
        <div className="bg-neon-card border border-gray-800 rounded-xl p-6 relative overflow-hidden group hover:border-neon/50 transition-all flex flex-col justify-between">
          <div className="absolute right-0 top-0 w-24 h-24 bg-neon/10 rounded-bl-full -mr-4 -mt-4 group-hover:bg-neon/20 transition-colors"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-neon/10 rounded-lg text-neon">
                <Wallet size={24} />
              </div>
              <span className="text-gray-400 font-medium">Saldo Disponível</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{formatCurrency(45.00)}</div>
            <div className="text-sm text-neon flex items-center gap-1 mb-6">
              <ArrowUpRight size={14} /> +R$ 15,00 esta semana
            </div>
          </div>

          <button 
            onClick={handleAddMoney}
            className="w-full py-2.5 bg-neon/10 hover:bg-neon/20 border border-neon/30 hover:border-neon rounded-lg text-neon font-bold transition-all flex items-center justify-center gap-2 relative z-10"
          >
            <Plus size={18} />
            Adicionar Dinheiro
          </button>
        </div>

        {/* Last Recarge */}
        <div className="bg-neon-card border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
              <History size={24} />
            </div>
            <span className="text-gray-400 font-medium">Última Recarga</span>
          </div>
          <div className="text-xl font-bold text-white mb-1">Vivo (11) 9...</div>
          <div className="text-sm text-gray-500 mb-4">Há 2 horas • R$ 30,00</div>
          <button 
              onClick={() => navigate('/history')}
              className="text-sm text-gray-400 hover:text-white hover:underline transition-colors text-left"
            >
              Ver detalhes
            </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-neon-card border border-gray-800 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Gastos Mensais</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis 
                    dataKey="name" 
                    stroke="#666" 
                    tick={{fill: '#666'}} 
                    axisLine={false}
                    tickLine={false}
                />
                <YAxis 
                    stroke="#666" 
                    tick={{fill: '#666'}} 
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `R$ ${value}`}
                />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}
                    itemStyle={{ color: '#28a745' }}
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar 
                    dataKey="value" 
                    fill="#28a745" 
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions List */}
        <div className="bg-neon-card border border-gray-800 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Histórico Recente</h3>
          <div className="space-y-4">
            {recentTransactions.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-white">
                    {t.provider.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-medium">{t.provider}</p>
                    <p className="text-xs text-gray-500">{t.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-neon font-bold">{formatCurrency(t.value)}</p>
                  <p className="text-xs text-green-500">{t.status}</p>
                </div>
              </div>
            ))}
            
            <button 
              onClick={() => navigate('/history')}
              className="w-full py-2 text-sm text-gray-400 hover:text-white hover:underline transition-colors"
            >
              Ver histórico completo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};