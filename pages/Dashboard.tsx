
import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid 
} from 'recharts';
import { 
  Wallet, 
  History, 
  ArrowUpRight, 
  Plus, 
  FileText, 
  Zap, 
  Headphones, 
  User, 
  LogOut, 
  ChevronRight 
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { formatCurrency } from '../types';
import { ReceiptModal } from '../components/ui/ReceiptModal';
import { WelcomeToast } from '../components/ui/WelcomeToast';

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
  const location = useLocation();
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);
  const [showWelcome, setShowWelcome] = useState(false);
  
  // Get first name or fallback
  const rawName = localStorage.getItem('userName') || 'Usuário';
  const firstName = rawName.split(' ')[0];

  useEffect(() => {
    // Show welcome toast only if coming from a successful login/signup action
    if (location.state && (location.state as any).showWelcome) {
        setShowWelcome(true);
        // Replace history so a refresh doesn't show it again
        window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('userName');
    navigate('/login');
  };

  const quickActions = [
    { 
      label: 'Nova Recarga', 
      icon: Zap, 
      desc: 'Fazer pedido', 
      action: () => navigate('/'),
      color: 'text-neon',
      bg: 'bg-neon/10',
      border: 'hover:border-neon'
    },
    { 
      label: 'Histórico', 
      icon: History, 
      desc: 'Meus Pedidos', 
      action: () => navigate('/history'),
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'hover:border-blue-500'
    },
    { 
      label: 'Adicionar Saldo', 
      icon: Plus, 
      desc: 'Depositar via Pix', 
      action: () => alert('Funcionalidade em breve'),
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      border: 'hover:border-green-500'
    },
    { 
      label: 'Suporte', 
      icon: Headphones, 
      desc: 'Ajuda WhatsApp', 
      action: () => window.open('https://wa.me/', '_blank'),
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
      border: 'hover:border-yellow-500'
    },
    { 
      label: 'Meu Perfil', 
      icon: User, 
      desc: 'Dados pessoais', 
      action: () => alert('Edição de perfil em breve'),
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'hover:border-purple-500'
    },
    { 
      label: 'Sair', 
      icon: LogOut, 
      desc: 'Encerrar sessão', 
      action: handleLogout,
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      border: 'hover:border-red-500'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Welcome Toast Notification */}
      {showWelcome && (
        <WelcomeToast 
          name={firstName} 
          onClose={() => setShowWelcome(false)} 
        />
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Olá, {firstName}</h1>
          <p className="text-gray-400">Bem-vindo ao seu painel de controle.</p>
        </div>
        <div className="flex gap-3">
           {/* Header Actions if needed */}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Balance Card */}
        <div className="bg-neon-card border-rgb rounded-xl p-6 relative overflow-hidden group transition-all flex flex-col justify-between shadow-lg">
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
        </div>

        {/* Last Recarge */}
        <div className="bg-neon-card border-rgb rounded-xl p-6 hover:border-gray-700 transition-all flex flex-col justify-center">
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

      {/* Quick Actions Grid - New Section */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Acesso Rápido</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={action.action}
              className={`
                group relative p-3 md:p-4 rounded-xl border border-gray-800 bg-neon-surface 
                hover:bg-gray-800/80 transition-all duration-200 flex flex-col items-center justify-center gap-2 md:gap-3 text-center
                ${action.border}
              `}
            >
              <div className={`p-2.5 md:p-3 rounded-full ${action.bg} ${action.color} group-hover:scale-110 transition-transform`}>
                <action.icon size={20} className="md:w-6 md:h-6" />
              </div>
              <div>
                <div className="font-bold text-white text-xs md:text-base">{action.label}</div>
                <div className="text-[10px] md:text-xs text-gray-500 mt-1 hidden sm:block">{action.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-neon-card border-rgb rounded-xl p-6">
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
        <div className="bg-neon-card border-rgb rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-xl font-bold text-white">Histórico Recente</h3>
             <button onClick={() => navigate('/history')} className="text-neon hover:underline text-sm">Ver tudo</button>
          </div>
          <div className="space-y-4">
            {recentTransactions.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors group cursor-pointer" onClick={() => setSelectedReceipt(t)}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-white">
                    {t.provider.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-medium">{t.provider}</p>
                    <p className="text-xs text-gray-500">{t.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="text-right">
                        <p className="text-neon font-bold">{formatCurrency(t.value)}</p>
                    </div>
                    <ChevronRight size={16} className="text-gray-600 group-hover:text-neon" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ReceiptModal 
        data={selectedReceipt} 
        isOpen={!!selectedReceipt} 
        onClose={() => setSelectedReceipt(null)} 
      />
    </div>
  );
};