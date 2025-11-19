
import { LucideIcon } from "lucide-react";

export enum RechargeCategory {
  MOBILE = 'CELULAR',
  STREAMING = 'STREAMING',
  GAMES = 'GAMES',
  TRANSPORT = 'TRANSPORTE'
}

export interface Provider {
  id: string;
  name: string;
  category: RechargeCategory;
  logo: string;
  colors: string;
}

export interface RechargePackage {
    faceValue: number; // Valor da recarga (crédito recebido)
    cost: number;      // Valor a pagar (com desconto)
}

export interface InventoryItem {
  id: string;
  providerId: string;
  type: 'ACCOUNT' | 'GIFTCARD';
  content: string; // Email:Pass or Code
  value: number;
  status: 'AVAILABLE' | 'SOLD';
  dateAdded: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  phone?: string; // Para identificador de celular
  cpf: string;
  status: 'ACTIVE' | 'BLOCKED';
  joinDate: string;
}

export interface SalesRecord {
  id: string;
  date: string;
  customerIdentifier: string; // Email ou Telefone do cliente
  productName: string;
  category: string;
  value: number;
  status: 'COMPLETED' | 'PENDING' | 'REFUNDED';
}

export interface Affiliate {
  id: string;
  name: string;
  email: string;
  code: string;
  commission: number; // Percentage
  status: 'ACTIVE' | 'INACTIVE';
  sales: number;
  earnings: number;
  joinDate: string;
}

export const MOCK_PROVIDERS: Provider[] = [
  { id: 'vivo', name: 'Vivo', category: RechargeCategory.MOBILE, logo: 'smartphone', colors: 'bg-purple-600' },
  { id: 'claro', name: 'Claro', category: RechargeCategory.MOBILE, logo: 'smartphone', colors: 'bg-red-600' },
  { id: 'tim', name: 'TIM', category: RechargeCategory.MOBILE, logo: 'smartphone', colors: 'bg-blue-600' },
  { id: 'netflix', name: 'Netflix', category: RechargeCategory.STREAMING, logo: 'tv', colors: 'bg-red-700' },
  { id: 'amazon', name: 'Amazon Prime', category: RechargeCategory.STREAMING, logo: 'shopping-cart', colors: 'bg-blue-400' },
  { id: 'spotify', name: 'Spotify', category: RechargeCategory.STREAMING, logo: 'music', colors: 'bg-green-500' },
  { id: 'uber', name: 'Uber', category: RechargeCategory.STREAMING, logo: 'car', colors: 'bg-black' },
  { id: 'freefire', name: 'Free Fire', category: RechargeCategory.GAMES, logo: 'gamepad-2', colors: 'bg-orange-500' },
  { id: 'googleplay', name: 'Google Play', category: RechargeCategory.GAMES, logo: 'play', colors: 'bg-green-600' },
];

export const RECHARGE_AMOUNTS = [15, 20, 30, 50, 100];

// Configuração específica de pacotes por operadora
export const PROVIDER_PACKAGES: Record<string, RechargePackage[]> = {
    'tim': [
        { faceValue: 15, cost: 10.50 },
        { faceValue: 20, cost: 12.50 },
        { faceValue: 30, cost: 15.50 },
        { faceValue: 40, cost: 19.50 },
        { faceValue: 50, cost: 22.50 },
        { faceValue: 60, cost: 31.50 },
        { faceValue: 100, cost: 45.50 },
    ],
    'claro': [
        { faceValue: 20, cost: 13.50 },
        { faceValue: 25, cost: 15.50 },
        { faceValue: 30, cost: 16.50 },
        { faceValue: 40, cost: 19.50 },
        { faceValue: 50, cost: 22.50 },
    ],
    'vivo': [
        { faceValue: 20, cost: 15.00 },
        { faceValue: 25, cost: 18.00 },
        { faceValue: 30, cost: 23.00 },
    ]
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
};

export const formatPhone = (value: string) => {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .replace(/(-\d{4})\d+?$/, '$1');
};

export const formatCPF = (value: string) => {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})/, '$1-$2')
    .replace(/(-\d{2})\d+?$/, '$1');
};

export const validateCPF = (cpf: string) => {
  cpf = cpf.replace(/[^\d]+/g, '');
  if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) return false;
  
  let soma = 0;
  let resto;
  
  for (let i = 1; i <= 9; i++) 
      soma = soma + parseInt(cpf.substring(i-1, i)) * (11 - i);
  
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(9, 10))) return false;
  
  soma = 0;
  for (let i = 1; i <= 10; i++) 
      soma = soma + parseInt(cpf.substring(i-1, i)) * (12 - i);
  
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(10, 11))) return false;
  
  return true;
};

export const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const isValidMobileNumber = (phone: string) => {
  const num = phone.replace(/\D/g, '');
  return num.length === 11 && num[2] === '9';
};

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  description: string;
  status: 'completed' | 'pending';
}
