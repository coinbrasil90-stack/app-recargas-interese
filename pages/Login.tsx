import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Zap, Mail, Lock, ArrowRight, User, Shield } from 'lucide-react';
import { formatCPF, validateCPF, validateEmail } from '../types';

export const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{identifier?: string, password?: string, name?: string}>({});
  const [loading, setLoading] = useState(false);

  const handleIdentifierChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    
    // Check if user is typing digits (likely CPF)
    // We allow typing letters for Email, so only mask if it starts with digits
    const isDigitStart = /^\d/.test(value);
    
    if (isDigitStart) {
      // Limit length to CPF max
      const numericValue = value.replace(/\D/g, '');
      if (numericValue.length <= 11) {
        value = formatCPF(numericValue);
      } else {
        // If trying to type more than 11 digits, keep the max formatted
        value = formatCPF(numericValue.slice(0, 11));
      }
    }

    setIdentifier(value);
    // Clear error when user types
    if (errors.identifier) setErrors({...errors, identifier: undefined});
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (errors.password) setErrors({...errors, password: undefined});
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('Em breve: Um link de recuperação será enviado para seu e-mail.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: {identifier?: string, password?: string, name?: string} = {};
    let isValid = true;

    // Validation Logic
    if (!isLogin && !name.trim()) {
      newErrors.name = 'Nome completo é obrigatório.';
      isValid = false;
    }

    if (!identifier) {
      newErrors.identifier = 'Campo obrigatório.';
      isValid = false;
    } else {
      const isEmail = identifier.includes('@');
      if (isEmail) {
        if (!validateEmail(identifier)) {
          newErrors.identifier = 'E-mail inválido. Verifique o formato.';
          isValid = false;
        }
      } else {
        // If not an email, verify if it's a valid CPF or just an invalid string
        if (!validateCPF(identifier)) {
          if (/[a-zA-Z]/.test(identifier)) {
            // Has letters but no @
            newErrors.identifier = 'E-mail inválido.';
          } else {
            // Digits only
            newErrors.identifier = 'CPF inválido. Verifique os números digitados.';
          }
          isValid = false;
        }
      }
    }

    if (!password) {
      newErrors.password = 'Senha obrigatória.';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'A senha deve ter no mínimo 6 caracteres.';
      isValid = false;
    }

    if (!isLogin && password !== confirmPassword) {
      newErrors.password = 'As senhas não conferem.';
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      setLoading(true);
      
      // Store user name for the session (Simulating backend)
      if (!isLogin) {
        localStorage.setItem('userName', name);
      } else {
        // If logging in and no name is stored, set a default or keep existing
        if (!localStorage.getItem('userName')) {
             localStorage.setItem('userName', 'Usuário RecargaOne');
        }
      }

      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        // Redirect to dashboard after successful login/signup
        navigate('/dashboard');
      }, 1500);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setIdentifier('');
    setPassword('');
    setConfirmPassword('');
    setName('');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Brand Section */}
      <div className="md:w-1/2 bg-black relative overflow-hidden flex flex-col items-center justify-center p-12 text-center border-b md:border-b-0 md:border-r border-gray-900">
        <div className="absolute inset-0 bg-neon/5"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon/10 blur-[100px] rounded-full"></div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="p-3 bg-neon rounded-xl shadow-neon">
               <Zap className="text-black w-8 h-8" fill="currentColor" />
            </div>
            <span className="text-4xl font-bold text-white">Recarga<span className="text-neon">One</span></span>
          </div>
          <h2 className="text-2xl font-bold text-white">A maneira mais rápida de recarregar.</h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Junte-se a milhares de brasileiros que economizam tempo e ganham agilidade no dia a dia.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="md:w-1/2 flex items-center justify-center p-6 md:p-12 bg-neon-surface">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-white">{isLogin ? 'Bem-vindo de volta' : 'Crie sua conta'}</h2>
            <p className="mt-2 text-gray-400">
              {isLogin ? 'Entre com seus dados para acessar.' : 'Preencha os dados para começar.'}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {!isLogin && (
              <Input 
                label="Nome Completo" 
                placeholder="Ex: Maria Silva"
                icon={<User size={20} />}
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
              />
            )}

            <Input 
              label="E-mail ou CPF" 
              placeholder="seu@email.com ou 000.000.000-00"
              icon={<Mail size={20} />}
              value={identifier}
              onChange={handleIdentifierChange}
              error={errors.identifier}
            />
            <Input 
              label="Senha" 
              type="password" 
              placeholder="••••••••"
              icon={<Lock size={20} />}
              value={password}
              onChange={handlePasswordChange}
              error={errors.password}
            />
            
            {!isLogin && (
                <Input 
                label="Confirmar Senha" 
                type="password" 
                placeholder="••••••••"
                icon={<Lock size={20} />}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                error={errors.password && password !== confirmPassword ? 'As senhas não conferem' : undefined}
                />
            )}

            {isLogin && (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input id="remember-me" type="checkbox" className="h-4 w-4 rounded border-gray-700 bg-gray-800 text-neon focus:ring-neon" />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">Lembrar-me</label>
                </div>
                <div className="text-sm">
                  <button onClick={handleForgotPassword} className="font-medium text-neon hover:text-neon-glow">Esqueceu a senha?</button>
                </div>
              </div>
            )}

            <Button className="w-full" size="lg" type="submit" isLoading={loading}>
              {isLogin ? 'Entrar na Plataforma' : 'Criar Conta Grátis'} <ArrowRight size={18} className="ml-2" />
            </Button>
          </form>

          <div className="text-center">
             <p className="text-gray-400">
               {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
               <button 
                 onClick={toggleMode}
                 className="ml-2 text-neon font-bold hover:underline"
               >
                 {isLogin ? 'Cadastre-se' : 'Faça Login'}
               </button>
             </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800 text-center">
            <button 
              onClick={() => navigate('/admin')}
              className="inline-flex items-center gap-2 text-xs text-gray-600 hover:text-neon transition-colors"
            >
              <Shield size={12} /> Acesso Administrativo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};