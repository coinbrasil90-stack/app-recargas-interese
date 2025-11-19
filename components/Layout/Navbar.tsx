
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Zap, Menu, X, User, Home, LayoutDashboard, History, LogOut, Plus } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Check actual auth state from storage
  const isAuth = !!localStorage.getItem('userName');
  
  // Get user name from storage or default
  const userName = localStorage.getItem('userName') || 'Usuário';

  const handleLogout = () => {
    // Clear auth data
    localStorage.removeItem('userName');
    navigate('/login');
  };

  const handleAddMoney = () => {
    alert('Funcionalidade de depósito via Pix em desenvolvimento.');
  };

  const NavLink = ({ to, children, icon: Icon }: { to: string; children?: React.ReactNode; icon: any }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        onClick={() => setIsOpen(false)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          isActive 
            ? 'text-neon bg-neon-dim/20' 
            : 'text-gray-400 hover:text-white hover:bg-white/5'
        }`}
      >
        <Icon size={18} />
        <span className="font-medium">{children}</span>
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-neon-dark/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-neon rounded-full shadow-neon">
              <Zap className="text-black h-5 w-5" fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Recarga<span className="text-neon">One</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/" icon={Home}>Início</NavLink>
            {isAuth && (
              <>
                <NavLink to="/dashboard" icon={LayoutDashboard}>Painel</NavLink>
              </>
            )}
            {isAuth ? (
               <div className="flex items-center gap-4 ml-4 border-l border-gray-800 pl-4">
                  <div className="text-right hidden lg:flex flex-col items-end justify-center">
                    <p className="text-sm font-medium text-white leading-none mb-1">{userName}</p>
                    <div className="flex items-center gap-2">
                        <p className="text-xs text-gray-400">R$ 45,00</p>
                        <button 
                            onClick={handleAddMoney}
                            className="flex items-center gap-1 px-2 py-0.5 rounded bg-neon/10 hover:bg-neon text-neon hover:text-black border border-neon/20 hover:border-transparent text-[10px] font-bold uppercase tracking-wide transition-all"
                        >
                            <Plus size={10} strokeWidth={3} />
                            Adicionar
                        </button>
                    </div>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 hover:bg-gray-800 rounded-full transition-colors text-gray-400 hover:text-white"
                    title="Sair"
                  >
                    <LogOut size={20} />
                  </button>
               </div>
            ) : (
              <Link to="/login" className="ml-4 px-5 py-2 bg-neon text-black font-bold rounded-lg hover:bg-neon-glow shadow-neon transition-all">
                Entrar
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-neon-card border-b border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <NavLink to="/" icon={Home}>Início</NavLink>
            {isAuth && (
              <>
                <NavLink to="/dashboard" icon={LayoutDashboard}>Minha Conta</NavLink>
                <NavLink to="/history" icon={History}>Histórico de Pedidos</NavLink>
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors w-full text-left text-gray-400 hover:text-white hover:bg-white/5"
                >
                  <LogOut size={18} />
                  <span className="font-medium">Sair</span>
                </button>
              </>
            )}
            {!isAuth && (
               <Link to="/login" onClick={() => setIsOpen(false)} className="block w-full text-center mt-4 px-5 py-3 bg-neon text-black font-bold rounded-lg">
                Entrar / Cadastrar
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
