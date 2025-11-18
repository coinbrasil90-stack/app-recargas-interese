import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Plus, 
  LogOut, 
  Search, 
  Trash2, 
  CheckCircle2, 
  TrendingUp,
  Users,
  UserPlus,
  Percent,
  Menu,
  X,
  Gift,
  User
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { MOCK_PROVIDERS, InventoryItem, Affiliate, formatCurrency } from '../types';

// Mock initial data
const INITIAL_INVENTORY: InventoryItem[] = [
  { id: '1', providerId: 'netflix', type: 'ACCOUNT', content: 'cliente1@email.com:Senha123', value: 35.90, status: 'AVAILABLE', dateAdded: '2024-03-10' },
  { id: '2', providerId: 'netflix', type: 'ACCOUNT', content: 'cliente2@email.com:Senha123', value: 35.90, status: 'SOLD', dateAdded: '2024-03-09' },
  { id: '3', providerId: 'amazon', type: 'ACCOUNT', content: 'user@amazon.com:Prime2024', value: 14.90, status: 'AVAILABLE', dateAdded: '2024-03-11' },
  { id: '4', providerId: 'spotify', type: 'GIFTCARD', content: 'ABCD-1234-EFGH-5678', value: 50.00, status: 'AVAILABLE', dateAdded: '2024-03-12' },
];

const INITIAL_AFFILIATES: Affiliate[] = [
  { id: '1', name: 'Carlos Vendedor', email: 'carlos@email.com', code: 'CARLOS10', commission: 10, status: 'ACTIVE', sales: 1250.00, earnings: 125.00, joinDate: '2024-01-15' },
  { id: '2', name: 'Ana Revenda', email: 'ana@email.com', code: 'ANA2024', commission: 15, status: 'ACTIVE', sales: 3400.00, earnings: 510.00, joinDate: '2024-02-01' },
];

export const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'affiliates'>('dashboard');
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [affiliates, setAffiliates] = useState<Affiliate[]>(INITIAL_AFFILIATES);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Modals State
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAffiliateModal, setShowAffiliateModal] = useState(false);
  
  // Forms State
  const [newItem, setNewItem] = useState({
    providerId: '',
    type: 'ACCOUNT' as 'ACCOUNT' | 'GIFTCARD',
    content: '',
    value: '',
  });

  const [newAffiliate, setNewAffiliate] = useState({
    name: '',
    email: '',
    code: '',
    commission: '10'
  });

  const handleLogout = () => {
    navigate('/login');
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

  const handleAddAffiliate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAffiliate.name || !newAffiliate.email || !newAffiliate.code) return;

    const affiliate: Affiliate = {
      id: Date.now().toString(),
      name: newAffiliate.name,
      email: newAffiliate.email,
      code: newAffiliate.code.toUpperCase(),
      commission: parseFloat(newAffiliate.commission),
      status: 'ACTIVE',
      sales: 0,
      earnings: 0,
      joinDate: new Date().toLocaleDateString('pt-BR')
    };

    setAffiliates([affiliate, ...affiliates]);
    setShowAffiliateModal(false);
    setNewAffiliate({ name: '', email: '', code: '', commission: '10' });
  };

  const totalValue = inventory.reduce((acc, item) => item.status === 'AVAILABLE' ? acc + item.value : acc, 0);
  const totalItems = inventory.length;
  const soldItems = inventory.filter(i => i.status === 'SOLD').length;

  const NavItems = () => (
    <>
      <button 
        onClick={() => { setActiveTab('dashboard'); setIsMobileMenuOpen(false); }}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-neon/20 text-neon' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
      >
        <LayoutDashboard size={20} />
        <span className="font-medium">Visão Geral</span>
      </button>
      
      <button 
        onClick={() => { setActiveTab('inventory'); setIsMobileMenuOpen(false); }}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'inventory' ? 'bg-neon/20 text-neon' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
      >
        <Package size={20} />
        <span className="font-medium">Estoque / Produtos</span>
      </button>

       <button 
        onClick={() => { setActiveTab('affiliates'); setIsMobileMenuOpen(false); }}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'affiliates' ? 'bg-neon/20 text-neon' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
      >
        <Users size={20} />
        <span className="font-medium">Afiliados</span>
      </button>
    </>
  );

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans flex">
      
      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-gray-800 bg-neon-card hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-800">
           <h1 className="text-2xl font-bold text-white">Recarga<span className="text-neon">One</span></h1>
           <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Admin Panel</span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItems />
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-red-400 transition-colors"
          >
            <LogOut size={20} />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="absolute left-0 top-0 w-64 h-full bg-neon-card border-r border-gray-800 flex flex-col animate-in slide-in-from-left duration-200" onClick={e => e.stopPropagation()}>
             <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                <div>
                    <h1 className="text-xl font-bold text-white">Recarga<span className="text-neon">One</span></h1>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Admin</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
                    <X size={24} />
                </button>
             </div>
             <nav className="flex-1 p-4 space-y-2">
                <NavItems />
             </nav>
             <div className="p-4 border-t border-gray-800">
                <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-red-400 transition-colors"
                >
                    <LogOut size={20} />
                    <span>Sair</span>
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden h-16 border-b border-gray-800 flex items-center justify-between px-4 bg-neon-card">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileMenuOpen(true)} className="text-gray-400 hover:text-white">
                <Menu size={24} />
            </button>
            <span className="font-bold text-white">Admin Panel</span>
          </div>
          <button onClick={handleLogout} className="text-gray-400 hover:text-white"><LogOut size={20} /></button>
        </header>

        <div className="flex-1 overflow-auto p-6 md:p-8">
          
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <h2 className="text-3xl font-bold text-white">Visão Geral</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-neon-surface border border-gray-800 p-6 rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-400 font-medium">Valor em Estoque</h3>
                    <TrendingUp className="text-neon" />
                  </div>
                  <p className="text-3xl font-bold text-white">{formatCurrency(totalValue)}</p>
                </div>

                <div className="bg-neon-surface border border-gray-800 p-6 rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-400 font-medium">Total de Produtos</h3>
                    <Package className="text-blue-400" />
                  </div>
                  <p className="text-3xl font-bold text-white">{totalItems}</p>
                </div>

                <div className="bg-neon-surface border border-gray-800 p-6 rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-400 font-medium">Vendas Realizadas</h3>
                    <CheckCircle2 className="text-green-400" />
                  </div>
                  <p className="text-3xl font-bold text-white">{soldItems}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-3xl font-bold text-white">Gerenciar Estoque</h2>
                <Button onClick={() => setShowAddModal(true)}>
                  <Plus size={18} className="mr-2" /> Adicionar Produto
                </Button>
              </div>

              <div className="bg-neon-surface border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-900/50 border-b border-gray-800">
                        <th className="p-4 font-medium text-gray-400">Produto</th>
                        <th className="p-4 font-medium text-gray-400">Tipo</th>
                        <th className="p-4 font-medium text-gray-400">Conteúdo</th>
                        <th className="p-4 font-medium text-gray-400">Valor</th>
                        <th className="p-4 font-medium text-gray-400">Status</th>
                        <th className="p-4 font-medium text-gray-400">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {inventory.map((item) => {
                        const provider = MOCK_PROVIDERS.find(p => p.id === item.providerId);
                        return (
                          <tr key={item.id} className="hover:bg-white/5 transition-colors">
                            <td className="p-4 flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold ${provider?.colors || 'bg-gray-700'}`}>
                                {provider?.name.substring(0,2).toUpperCase() || '??'}
                              </div>
                              <span className="font-medium">{provider?.name || item.providerId}</span>
                            </td>
                            <td className="p-4 text-sm">
                              <div className="flex items-center gap-2">
                                {item.type === 'ACCOUNT' ? (
                                    <User size={16} className="text-blue-400" />
                                ) : (
                                    <Gift size={16} className="text-pink-400" />
                                )}
                                <span>{item.type === 'ACCOUNT' ? 'Conta' : 'Gift Card'}</span>
                              </div>
                            </td>
                            <td className="p-4 font-mono text-sm text-gray-400">
                                {item.status === 'SOLD' ? '••••••••' : item.content}
                            </td>
                            <td className="p-4 font-medium text-neon">
                              {formatCurrency(item.value)}
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-bold ${item.status === 'AVAILABLE' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                {item.status === 'AVAILABLE' ? 'Disponível' : 'Vendido'}
                              </span>
                            </td>
                            <td className="p-4">
                              <button className="p-2 hover:bg-gray-700 rounded text-gray-400 hover:text-white">
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                      {inventory.length === 0 && (
                        <tr>
                            <td colSpan={6} className="p-8 text-center text-gray-500">Nenhum produto em estoque.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'affiliates' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-3xl font-bold text-white">Afiliados e Parceiros</h2>
                <Button onClick={() => setShowAffiliateModal(true)}>
                  <UserPlus size={18} className="mr-2" /> Criar Afiliado
                </Button>
              </div>

              <div className="bg-neon-surface border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-900/50 border-b border-gray-800">
                        <th className="p-4 font-medium text-gray-400">Nome</th>
                        <th className="p-4 font-medium text-gray-400">Código</th>
                        <th className="p-4 font-medium text-gray-400">Comissão</th>
                        <th className="p-4 font-medium text-gray-400">Vendas Totais</th>
                        <th className="p-4 font-medium text-gray-400">Ganhos</th>
                        <th className="p-4 font-medium text-gray-400">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {affiliates.map((aff) => (
                        <tr key={aff.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-4">
                            <div className="font-medium text-white">{aff.name}</div>
                            <div className="text-xs text-gray-500">{aff.email}</div>
                          </td>
                          <td className="p-4 font-mono text-neon">
                            {aff.code}
                          </td>
                          <td className="p-4 text-white">
                            {aff.commission}%
                          </td>
                          <td className="p-4 text-white">
                            {formatCurrency(aff.sales)}
                          </td>
                           <td className="p-4 font-bold text-green-400">
                            {formatCurrency(aff.earnings)}
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${aff.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                              {aff.status === 'ACTIVE' ? 'Ativo' : 'Inativo'}
                            </span>
                          </td>
                        </tr>
                      ))}
                       {affiliates.length === 0 && (
                        <tr>
                            <td colSpan={6} className="p-8 text-center text-gray-500">Nenhum afiliado cadastrado.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Add Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neon-card border border-gray-700 rounded-xl w-full max-w-md p-6 animate-in zoom-in duration-300">
            <h3 className="text-xl font-bold mb-4">Adicionar Novo Produto</h3>
            
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Produto / Serviço</label>
                <select 
                  className="w-full bg-neon-surface border border-gray-700 rounded-lg p-3 text-white focus:border-neon focus:ring-1 focus:ring-neon outline-none"
                  value={newItem.providerId}
                  onChange={(e) => setNewItem({...newItem, providerId: e.target.value})}
                  required
                >
                  <option value="">Selecione...</option>
                  {MOCK_PROVIDERS.filter(p => p.category !== 'CELULAR').map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Tipo</label>
                <div className="grid grid-cols-2 gap-2">
                    <button
                        type="button"
                        className={`p-2 rounded-lg border ${newItem.type === 'ACCOUNT' ? 'bg-neon/20 border-neon text-neon' : 'border-gray-700 text-gray-400'}`}
                        onClick={() => setNewItem({...newItem, type: 'ACCOUNT'})}
                    >
                        Conta (Login)
                    </button>
                     <button
                        type="button"
                        className={`p-2 rounded-lg border ${newItem.type === 'GIFTCARD' ? 'bg-neon/20 border-neon text-neon' : 'border-gray-700 text-gray-400'}`}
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

              <div className="flex gap-3 pt-2">
                <Button type="button" variant="secondary" className="flex-1" onClick={() => setShowAddModal(false)}>
                    Cancelar
                </Button>
                <Button type="submit" className="flex-1">
                    Adicionar
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Affiliate Modal */}
      {showAffiliateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neon-card border border-gray-700 rounded-xl w-full max-w-md p-6 animate-in zoom-in duration-300">
            <h3 className="text-xl font-bold mb-4">Novo Afiliado</h3>
            
            <form onSubmit={handleAddAffiliate} className="space-y-4">
              <Input 
                label="Nome do Afiliado"
                placeholder="Ex: João Vendedor"
                value={newAffiliate.name}
                onChange={(e) => setNewAffiliate({...newAffiliate, name: e.target.value})}
                required
              />

              <Input 
                label="E-mail"
                type="email"
                placeholder="email@afiliado.com"
                value={newAffiliate.email}
                onChange={(e) => setNewAffiliate({...newAffiliate, email: e.target.value})}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <Input 
                  label="Código de Venda"
                  placeholder="JOAO10"
                  value={newAffiliate.code}
                  onChange={(e) => setNewAffiliate({...newAffiliate, code: e.target.value.toUpperCase()})}
                  required
                  className="uppercase"
                />
                
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Comissão (%)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Percent size={16} />
                    </div>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full bg-neon-surface border border-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:border-neon focus:ring-1 focus:ring-neon focus:outline-none placeholder-gray-600 transition-all duration-200"
                      value={newAffiliate.commission}
                      onChange={(e) => setNewAffiliate({...newAffiliate, commission: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="button" variant="secondary" className="flex-1" onClick={() => setShowAffiliateModal(false)}>
                    Cancelar
                </Button>
                <Button type="submit" className="flex-1">
                    Criar Afiliado
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};