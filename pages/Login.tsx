
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Zap, Lock, ArrowRight, User, Shield, Phone } from 'lucide-react';
import { formatCPF, validateCPF, formatPhone, isValidMobileNumber } from '../types';

export const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{identifier?: string, password?: string, name?: string, phone?: string, form?: string}>({});
  const [loading, setLoading] = useState(false);

  // Helper para limpar erros ao digitar
  const clearError = (field: keyof typeof errors) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[field];
      delete newErrors.form; // Sempre limpa o erro genérico ao tentar corrigir
      return newErrors;
    });
  };

  const handleIdentifierChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    
    // Strict CPF Masking - Digits only
    const numericValue = value.replace(/\D/g, '');
    if (numericValue.length <= 11) {
      value = formatCPF(numericValue);
    } else {
      // If trying to type more than 11 digits, keep the max formatted
      value = formatCPF(numericValue.slice(0, 11));
    }

    setIdentifier(value);
    if (errors.identifier || errors.form) clearError('identifier');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Aplica a máscara de telefone usando a função existente em types.ts
    const formattedValue = formatPhone(e.target.value);
    setPhone(formattedValue);
    if (errors.phone || errors.form) clearError('phone');
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (errors.password || errors.form) clearError('password');
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (errors.name || errors.form) clearError('name');
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
    if (errors.password || errors.form) clearError('password');
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('Em breve: Instruções de recuperação serão enviadas.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({}); // Limpa erros anteriores antes de validar
    
    const newErrors: {identifier?: string, password?: string, name?: string, phone?: string, form?: string} = {};
    let isValid = true;

    // --- Validação Comum ---
    if (!identifier) {
      newErrors.identifier = 'CPF é obrigatório.';
      isValid = false;
    } else if (!validateCPF(identifier)) {
      newErrors.identifier = 'CPF inválido. Verifique os números.';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Senha obrigatória.';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'A senha deve ter no mínimo 6 caracteres.';
      isValid = false;
    }

    // --- Validação Específica de Cadastro ---
    if (!isLogin) {
      const trimmedName = name.trim();
      if (!trimmedName) {
        newErrors.name = 'Nome e Sobrenome é obrigatório.';
        isValid = false;
      } else {
        const nameParts = trimmedName.split(/\s+/);
        const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;

        if (nameParts.length < 2) {
           newErrors.name = 'Por favor, digite seu nome e sobrenome.';
           isValid = false;
        } else if (!nameRegex.test(trimmedName)) {
           newErrors.name = 'O nome não deve conter números ou símbolos.';
           isValid = false;
        } else if (nameParts.some(part => part.length < 2)) {
           newErrors.name = 'Abreviações não são aceitas. Digite o nome completo.';
           isValid = false;
        }
      }

      if (!phone) {
        newErrors.phone = 'Número de celular é obrigatório.';
        isValid = false;
      } else if (!isValidMobileNumber(phone)) {
        newErrors.phone = 'Número inválido. Informe DDD + 9 dígitos (ex: 11 99999-9999).';
        isValid = false;
      }

      if (password !== confirmPassword) {
        newErrors.password = 'As senhas não conferem.';
        isValid = false;
      }
    }

    if (!isValid) {
      setErrors(newErrors);
      return;
    }

    // Se passou na validação local, processa
    setLoading(true);
    
    // Simulação de processamento
    setTimeout(() => {
      const rawCpf = identifier.replace(/\D/g, '');
      const storedUsers = JSON.parse(localStorage.getItem('recargaOne_users') || '[]');

      if (isLogin) {
        // --- LÓGICA DE LOGIN ---
        // Procura o usuário no "banco de dados" local
        const user = storedUsers.find((u: any) => u.cpf === rawCpf);

        if (!user) {
            setErrors({ form: 'Usuário não encontrado. Verifique o CPF ou cadastre-se.' });
            setLoading(false);
            return;
        }

        if (user.password !== password) {
            setErrors({ form: 'Senha incorreta.' });
            setLoading(false);
            return;
        }

        // Login Sucesso
        localStorage.setItem('userName', user.name);
        // Pass state to indicate fresh login for toast
        navigate('/dashboard', { state: { showWelcome: true } });

      } else {
        // --- LÓGICA DE CADASTRO ---
        
        // Verifica se já existe
        const userExists = storedUsers.find((u: any) => u.cpf === rawCpf);
        
        if (userExists) {
            setErrors({ identifier: 'Este CPF já possui uma conta cadastrada.' });
            setLoading(false);
            return;
        }

        // Cria novo usuário
        const newUser = {
          name: name.trim(),
          cpf: rawCpf,
          phone: phone,
          password: password
        };

        storedUsers.push(newUser);
        localStorage.setItem('recargaOne_users', JSON.stringify(storedUsers));
        localStorage.setItem('userName', newUser.name);
        
        // Pass state to indicate fresh login/signup for toast
        navigate('/dashboard', { state: { showWelcome: true } });
      }
    }, 1000);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setIdentifier('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    setPhone('');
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
        <div className="w-full max-w-md space-y-8 p-8 rounded-2xl border-rgb bg-black/50 backdrop-blur shadow-2xl">
          <div>
            <h2 className="text-3xl font-bold text-white">{isLogin ? 'Bem-vindo de volta' : 'Crie sua conta'}</h2>
            <p className="mt-2 text-gray-400">
              {isLogin ? 'Informe seu CPF para acessar.' : 'Preencha seus dados para começar.'}
            </p>
          </div>

          {errors.form && (
            <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm font-medium text-center animate-in fade-in">
              {errors.form}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {!isLogin && (
              <Input 
                label="Nome e Sobrenome" 
                placeholder="Ex: Maria Silva"
                icon={<User size={20} />}
                value={name}
                onChange={handleNameChange}
                error={errors.name}
              />
            )}

            <Input 
              label="CPF" 
              placeholder="000.000.000-00"
              icon={<Shield size={20} />}
              value={identifier}
              onChange={handleIdentifierChange}
              error={errors.identifier}
              maxLength={14}
            />

            {!isLogin && (
              <Input 
                label="Celular" 
                placeholder="(11) 99999-9999"
                icon={<Phone size={20} />}
                value={phone}
                onChange={handlePhoneChange}
                error={errors.phone}
                maxLength={15}
              />
            )}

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
                onChange={handleConfirmPasswordChange}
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

          <div className="text-center space-y-4">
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
        </div>
      </div>
    </div>
  );
};
