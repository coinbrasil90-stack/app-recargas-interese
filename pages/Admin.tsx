
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Plus, 
  LogOut, 
  Trash2, 
  CheckCircle2, 
  TrendingUp,
  Users,
  Menu,
  X,
  Gift,
  User,
  ShoppingBag,
  Search,
  Tv,
  Smartphone,
  Gamepad2,
  Car,
  Globe
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { 
  MOCK_PROVIDERS, 
  InventoryItem, 
  formatCurrency, 
  UserProfile, 
  SalesRecord,
  RechargeCategory,
  Provider
} from '../types';

// --- DADOS INICIAIS (MOCK) ---

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: '1', providerId: 'netflix', type: 'ACCOUNT', content: 'cliente1@email.com:Senha123', value: 35.90, status: 'AVAILABLE', dateAdded: '2024-03-10' },
  { id: '2', providerId: 'netflix', type: 'ACCOUNT', content: 'cliente2@email.com:Senha123', value: 35.90, status: 'SOLD', dateAdded: '2024-03-09' },
  { id: '3', providerId: 'amazon', type: 'ACCOUNT', content: 'user@amazon.com:Prime2024', value: 14.90, status: 'AVAILABLE', dateAdded: '2024-03-11' },
  { id: '4', providerId: 'spotify', type: 'GIFTCARD', content: 'ABCD-1234-EFGH-5678', value: 50.00, status: 'AVAILABLE', dateAdded: '2024-03-12' },
];

const INITIAL_USERS: UserProfile[] = [
  { id: '1', name: 'João Silva', cpf: '123.456.789-00', phone: '(11) 99999-8888', email: 'joao@gmail.com', status: 'ACTIVE', joinDate: '10/01/2024' },
  { id: '2', name: 'Maria Oliveira', cpf: '234.567.890-11', phone: '(21) 98888-7777', email: 'maria@hotmail.com', status: 'ACTIVE', joinDate: '15/02/2024' },
  { id: '3', name: 'Carlos Souza', cpf: '345.678.901-22', phone: '(31) 97777-6666', email: 'carlos@uol.com.br', status: 'BLOCKED', joinDate: '01/03/2024' },
];

const INITIAL_SALES: SalesRecord[] = [
  { id: '101', date: '14/03/2024 14:30', customerIdentifier: '(11) 99999-8888', productName: 'Vivo Recarga', category: 'Celular', value: 30.00, status: 'COMPLETED' },
  { id: '102', date: '14/03/2024 10:15', customerIdentifier: 'maria@hotmail.com', productName: 'Netflix Padrão', category: 'Streaming', value: 50.00, status: 'COMPLETED' },
  { id: '103', date: '13/03/2024 18:20', customerIdentifier: '(21) 98888-7777', productName: 'Free Fire 500 Diamantes', category: 'Games', value: 20.00, status: 'COMPLETED' },
  { id: '104', date: '12/03/2024 09:00', customerIdentifier: 'pedro@gmail.com', productName: 'Uber Card', category: 'Transporte', value: 50.00, status: 'PENDING' },
];

export const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'products' | 'sales'>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // State
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [sales] = useState<SalesRecord[]>(INITIAL_SALES);
  const [providers, setProviders] = useState<Provider[]>(MOCK_PROVIDERS);
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showProviderModal, setShowProviderModal] = useState(false);
  
  // Forms
  const [newItem, setNewItem] = useState({
    providerId: '',
    type: 'ACCOUNT' as 'ACCOUNT' | 'GIFTCARD',
    content: '',
    value: '',
  });

  const [newProvider, setNewProvider] = useState({
    name: '',
    category: RechargeCategory.STREAMING
  });

  const handleLogout = () => navigate('/login');

  // --- AÇÕES ---

  const handleDeleteUser = (id: string) => {
    if (confirm('Tem certeza que deseja deletar este usuário? Esta ação não pode ser desfeita.')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleDeleteProvider = (id: string) => {
    if (confirm('Remover este provedor? Isso pode afetar produtos existentes.')) {
      setProviders(providers.filter(p => p.id !== id));
    }
  };

  const handleAddProvider = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProvider.name) return;

    const provider: Provider = {
        id: newProvider.name.toLowerCase().replace(/[^a-z0-9]/g, ''),
        name: newProvider.name,
        category: newProvider.category,
        logo: 'tv', // Default icon
        colors: 'bg-gray-800' // Default color
    };

    setProviders([...providers, provider]);
    setShowProviderModal(false);
    setNewProvider({ name: '', category: RechargeCategory.STREAMING });
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.providerId || !newItem.content || !newItem.value) return;

    const item: InventoryItem = {
      id: Date.now().toString(),
      providerId: newItem.providerId,
      type: newItem.type,
      content: newItem.content,
      value: parseFloat(newItem.value),
      status: 'AVAILABLE',
      dateAdded: new Date().toLocaleDateString('pt-BR')
    };

    setInventory([item, ...inventory]);
    setShowAddModal(false);
    setNewItem({ providerId: '', type: 'ACCOUNT', content: '', value: '' });
  };

  // --- CÁLCULOS ---
  const totalRevenue = sales.reduce((acc, curr) => curr.status === 'COMPLETED' ? acc + curr.value : acc, 0);
  const activeUsersCount = users.filter(u => u.status === 'ACTIVE').length;

  // --- HELPER ICONS ---
  const getCategoryIcon = (cat: string) => {
      switch(cat) {
          case RechargeCategory.MOBILE: return <Smartphone size={16} />;
          case RechargeCategory.STREAMING: return <Tv size={16} />;
          case RechargeCategory.GAMES: return <Gamepad2 size={16} />;
          case RechargeCategory.TRANSPORT: return <Car size={16} />;
          default: return <Globe size={16} />;
      }
  };

  const NavButton = ({ tab, icon: Icon, label }: { tab: typeof activeTab, icon: any, label: string }) => (
    <button 
      onClick={() => { setActiveTab(tab); setIsMobileMenuOpen(false); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === tab ? 'bg-neon/20 text-neon border-r-2 border-neon' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans flex">
      
      {/* Sidebar Desktop */}
      <aside className="w-64 border-r border-gray-800 bg-neon-card hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-800">
           <h1 className="text-2xl font-bold text-white">Painel<span className="text-neon">Admin</span></h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <NavButton tab="dashboard" icon={LayoutDashboard} label="Visão Geral" />
          <NavButton tab="users" icon={Users} label="Usuários" />
          <NavButton tab="products" icon={Package} label="Catálogo" />
          <NavButton tab="sales" icon={ShoppingBag} label="Vendas" />
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-red-400 transition-colors">
            <LogOut size={20} /> <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 md:hidden flex flex-col" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="p-4 flex justify-end">
            <X size={24} />
          </div>
          <nav className="p-6 space-y-4">
             <NavButton tab="dashboard" icon={LayoutDashboard} label="Visão Geral" />
             <NavButton tab="users" icon={Users} label="Usuários" />
             <NavButton tab="products" icon={Package} label="Catálogo" />
             <NavButton tab="sales" icon={ShoppingBag} label="Vendas" />
             <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400"><LogOut size={20} /> Sair</button>
          </nav>
        </div>
      )}

      {/* Conteúdo Principal */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-black">
        {/* Header Mobile */}
        <header className="md:hidden h-16 border-b border-gray-800 flex items-center justify-between px-4 bg-neon-card">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileMenuOpen(true)} className="text-gray-400 hover:text-white">
                <Menu size={24} />
            </button>
            <span className="font-bold text-white">Administração</span>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          
          {/* --- DASHBOARD --- */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <h2 className="text-3xl font-bold text-white mb-6">Painel de Controle</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-neon-surface border border-gray-800 p-6 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute right-0 top-0 p-4 opacity-10"><TrendingUp size={64} className="text-neon" /></div>
                  <h3 className="text-gray-400 font-medium mb-2">Receita Total</h3>
                  <p className="text-3xl font-bold text-white">{formatCurrency(totalRevenue)}</p>
                </div>
                <div className="bg-neon-surface border border-gray-800 p-6 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute right-0 top-0 p-4 opacity-10"><Users size={64} className="text-blue-500" /></div>
                  <h3 className="text-gray-400 font-medium mb-2">Usuários Ativos</h3>
                  <p className="text-3xl font-bold text-white">{activeUsersCount}</p>
                </div>
                <div className="bg-neon-surface border border-gray-800 p-6 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute right-0 top-0 p-4 opacity-10"><CheckCircle2 size={64} className="text-green-500" /></div>
                  <h3 className="text-gray-400 font-medium mb-2">Vendas Hoje</h3>
                  <p className="text-3xl font-bold text-white">{sales.filter(s => s.date.includes('14/03')).length}</p>
                </div>
              </div>

              <div className="bg-neon-card border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Ações Rápidas</h3>
                <div className="flex gap-4">
                    <Button onClick={() => setActiveTab('products')} variant="outline">Gerenciar Catálogo</Button>
                    <Button onClick={() => setActiveTab('users')} variant="outline">Listar Usuários</Button>
                </div>
              </div>
            </div>
          )}

          {/* --- USUÁRIOS --- */}
          {activeTab === 'users' && (
            <div className="space-y-6 animate-in fade-in duration-500">
               <div className="flex justify-between items-center">
                   <h2 className="text-3xl font-bold text-white">Gerenciar Usuários</h2>
               </div>
               <div className="bg-neon-surface border border-gray-800 rounded-xl overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-gray-900/50 border-b border-gray-800 text-gray-400">
                      <tr>
                        <th className="p-4">Nome / CPF</th>
                        <th className="p-4">Contato</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {users.map(user => (
                        <tr key={user.id} className="hover:bg-white/5">
                          <td className="p-4">
                            <div className="font-bold text-white">{user.name}</div>
                            <div className="text-xs text-gray-500">{user.cpf}</div>
                          </td>
                          <td className="p-4 text-sm">
                            <div className="text-white">{user.email || '-'}</div>
                            <div className="text-gray-500">{user.phone || '-'}</div>
                          </td>
                          <td className="p-4">
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${user.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                              {user.status === 'ACTIVE' ? 'Ativo' : 'Bloqueado'}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <button 
                              onClick={() => handleDeleteUser(user.id)}
                              className="p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors" 
                              title="Deletar Usuário"
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {users.length === 0 && <div className="p-8 text-center text-gray-500">Nenhum usuário encontrado.</div>}
               </div>
            </div>
          )}

          {/* --- PRODUTOS E PROVEDORES --- */}
          {activeTab === 'products' && (
            <div className="space-y-8 animate-in fade-in duration-500">
               
               {/* Seção de Provedores (Serviços) */}
               <div>
                   <div className="flex justify-between items-center mb-4">
                      <h2 className="text-2xl font-bold text-white">Provedores e Serviços</h2>
                      <Button onClick={() => setShowProviderModal(true)} size="sm" variant="secondary">
                          <Plus size={16} className="mr-2" /> Novo Produtor
                      </Button>
                   </div>
                   <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                      {providers.map(p => (
                          <div key={p.id} className="bg-neon-surface border border-gray-800 p-3 rounded-xl flex flex-col items-center gap-2 relative group hover:border-neon/50 transition-colors">
                              <button 
                                onClick={() => handleDeleteProvider(p.id)}
                                className="absolute top-1 right-1 p-1 text-gray-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                  <X size={14} />
                              </button>
                              <div className={`w-8 h-8 rounded-full ${p.colors} flex items-center justify-center text-white`}>
                                  {getCategoryIcon(p.category)}
                              </div>
                              <div className="text-center">
                                  <p className="font-bold text-sm text-white truncate w-full">{p.name}</p>
                                  <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">{p.category}</p>
                              </div>
                          </div>
                      ))}
                   </div>
               </div>

               {/* Seção de Estoque */}
               <div>
                   <div className="flex justify-between items-center flex-wrap gap-4 mb-4 pt-4 border-t border-gray-800">
                      <h2 className="text-2xl font-bold text-white">Estoque de Produtos</h2>
                      <Button onClick={() => setShowAddModal(true)}><Plus size={18} className="mr-2" /> Adicionar Estoque</Button>
                   </div>

                   <div className="bg-neon-surface border border-gray-800 rounded-xl overflow-hidden">
                      <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-gray-900/50 border-b border-gray-800 text-gray-400">
                          <tr>
                            <th className="p-4">Serviço</th>
                            <th className="p-4">Tipo / Conteúdo</th>
                            <th className="p-4">Valor</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                          {inventory.map(item => {
                            const provider = providers.find(p => p.id === item.providerId);
                            return (
                              <tr key={item.id} className="hover:bg-white/5">
                                <td className="p-4 flex items-center gap-3">
                                   <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold text-white ${provider?.colors || 'bg-gray-700'}`}>
                                     {provider?.name.substring(0,2).toUpperCase() || '?'}
                                   </div>
                                   <span className="font-medium">{provider?.name || item.providerId}</span>
                                </td>
                                <td className="p-4">
                                   <div className="flex items-center gap-2 text-sm text-gray-300">
                                     {item.type === 'ACCOUNT' ? <User size={14} className="text-blue-400"/> : <Gift size={14} className="text-pink-400"/>}
                                     <span className="font-mono">{item.content}</span>
                                   </div>
                                </td>
                                <td className="p-4 font-bold text-neon">{formatCurrency(item.value)}</td>
                                <td className="p-4">
                                    <span className={`text-xs px-2 py-1 rounded ${item.status === 'AVAILABLE' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                                        {item.status === 'AVAILABLE' ? 'Disponível' : 'Vendido'}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <button className="text-gray-500 hover:text-red-400"><Trash2 size={16} /></button>
                                </td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                      </div>
                   </div>
               </div>
            </div>
          )}

          {/* --- VENDAS (HISTÓRICO) --- */}
          {activeTab === 'sales' && (
             <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-3xl font-bold text-white">Histórico de Vendas</h2>
                <div className="flex gap-2 max-w-md">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input 
                            type="text" 
                            placeholder="Buscar por cliente (número/email) ou produto..." 
                            className="w-full bg-neon-surface border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white focus:border-neon focus:outline-none"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="bg-neon-surface border border-gray-800 rounded-xl overflow-hidden shadow-lg">
                   <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[700px]">
                        <thead className="bg-gray-900/50 border-b border-gray-800 text-gray-400">
                        <tr>
                            <th className="p-4">Data / ID</th>
                            <th className="p-4">Cliente (Número/Email)</th>
                            <th className="p-4">Produto</th>
                            <th className="p-4 text-right">Valor</th>
                            <th className="p-4 text-center">Status</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                        {sales
                            .filter(s => 
                                s.customerIdentifier.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                s.productName.toLowerCase().includes(searchTerm.toLowerCase())
                            )
                            .map(sale => (
                            <tr key={sale.id} className="hover:bg-white/5">
                                <td className="p-4 text-sm">
                                    <div className="text-gray-300">{sale.date}</div>
                                    <div className="text-xs text-gray-500 font-mono">#{sale.id}</div>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2 font-bold text-white">
                                        <User size={16} className="text-gray-500" />
                                        {sale.customerIdentifier}
                                    </div>
                                </td>
                                <td className="p-4">
                                    <div className="text-white font-medium">{sale.productName}</div>
                                    <div className="text-xs text-gray-500 px-1.5 py-0.5 rounded bg-gray-800 inline-block mt-1">{sale.category}</div>
                                </td>
                                <td className="p-4 text-right font-bold text-neon text-lg">
                                    {formatCurrency(sale.value)}
                                </td>
                                <td className="p-4 text-center">
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full border ${
                                        sale.status === 'COMPLETED' ? 'bg-green-500/10 text-green-400 border-green-500/30' : 
                                        sale.status === 'PENDING' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' : 
                                        'bg-red-500/10 text-red-400 border-red-500/30'
                                    }`}>
                                        {sale.status === 'COMPLETED' ? 'Concluído' : sale.status === 'PENDING' ? 'Pendente' : 'Estornado'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                   </div>
                </div>
             </div>
          )}

        </div>
      </main>

      {/* Modal Adicionar Estoque */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neon-card border border-gray-700 rounded-xl w-full max-w-md p-6 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Adicionar Item ao Estoque</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Serviço / Provedor</label>
                <select 
                  className="w-full bg-neon-surface border border-gray-700 rounded-lg p-3 text-white focus:border-neon focus:ring-1 focus:ring-neon outline-none"
                  value={newItem.providerId}
                  onChange={(e) => setNewItem({...newItem, providerId: e.target.value})}
                  required
                >
                  <option value="">Selecione...</option>
                  {providers.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.category})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Tipo de Entrega</label>
                <div className="grid grid-cols-2 gap-2">
                    <button
                        type="button"
                        className={`p-2 rounded-lg border transition-colors ${newItem.type === 'ACCOUNT' ? 'bg-neon/20 border-neon text-neon' : 'border-gray-700 text-gray-400 hover:bg-gray-800'}`}
                        onClick={() => setNewItem({...newItem, type: 'ACCOUNT'})}
                    >
                        Conta (Login)
                    </button>
                     <button
                        type="button"
                        className={`p-2 rounded-lg border transition-colors ${newItem.type === 'GIFTCARD' ? 'bg-neon/20 border-neon text-neon' : 'border-gray-700 text-gray-400 hover:bg-gray-800'}`}
                        onClick={() => setNewItem({...newItem, type: 'GIFTCARD'})}
                    >
                        Gift Card
                    </button>
                </div>
              </div>

              <Input 
                label={newItem.type === 'ACCOUNT' ? "Login (Email:Senha)" : "Código do Gift Card"}
                placeholder={newItem.type === 'ACCOUNT' ? "exemplo@email.com:senha123" : "XXXX-XXXX-XXXX"}
                value={newItem.content}
                onChange={(e) => setNewItem({...newItem, content: e.target.value})}
                required
              />

              <Input 
                label="Valor de Venda (R$)"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={newItem.value}
                onChange={(e) => setNewItem({...newItem, value: e.target.value})}
                required
              />

              <Button type="submit" className="w-full mt-2">
                  Salvar no Estoque
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Adicionar Provedor (Produtor) */}
      {showProviderModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neon-card border border-gray-700 rounded-xl w-full max-w-sm p-6 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Novo Produtor</h3>
                <button onClick={() => setShowProviderModal(false)} className="text-gray-400 hover:text-white"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleAddProvider} className="space-y-4">
              <Input 
                label="Nome do Serviço (Ex: Disney+)"
                placeholder="Digite o nome..."
                value={newProvider.name}
                onChange={(e) => setNewProvider({...newProvider, name: e.target.value})}
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Categoria</label>
                <select 
                  className="w-full bg-neon-surface border border-gray-700 rounded-lg p-3 text-white focus:border-neon focus:ring-1 focus:ring-neon outline-none"
                  value={newProvider.category}
                  onChange={(e) => setNewProvider({...newProvider, category: e.target.value as RechargeCategory})}
                  required
                >
                  <option value={RechargeCategory.STREAMING}>Streaming</option>
                  <option value={RechargeCategory.GAMES}>Games</option>
                  <option value={RechargeCategory.TRANSPORT}>Transporte</option>
                  <option value={RechargeCategory.MOBILE}>Celular</option>
                </select>
              </div>

              <Button type="submit" className="w-full mt-2">
                  Criar Produtor
              </Button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
