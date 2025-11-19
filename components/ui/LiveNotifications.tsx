
import React, { useState, useEffect } from 'react';
import { Zap, ShoppingBag, Smartphone } from 'lucide-react';
import { formatCurrency, MOCK_PROVIDERS, RechargeCategory } from '../../types';

const NAMES = [
  "Ana Paula", "Vinícius", "Beatriz", "João", "Maria", "Pedro", "Lucas", 
  "Fernanda", "Rafael", "Juliana", "Gabriel", "Larissa", "Thiago", 
  "Camila", "Rodrigo", "Amanda", "Bruno", "Patrícia", "Felipe", "Mariana",
  "Carlos", "Daniela", "Eduardo", "Vanessa", "Gustavo", "Letícia"
];

const AMOUNTS = [15, 20, 30, 40, 50, 60, 100];

export const LiveNotifications = () => {
  const [visible, setVisible] = useState(false);
  const [notification, setNotification] = useState({ name: '', amount: 0, product: '', action: '' });
  
  // Verifica se o usuário está logado
  const isAuth = !!localStorage.getItem('userName');

  useEffect(() => {
    if (!isAuth) return; // Não inicia as notificações se não estiver logado

    let timeoutId: ReturnType<typeof setTimeout>;

    const triggerNotification = () => {
      const randomName = NAMES[Math.floor(Math.random() * NAMES.length)];
      const randomAmount = AMOUNTS[Math.floor(Math.random() * AMOUNTS.length)];
      
      // Pick a random product from the actual site providers
      const randomProvider = MOCK_PROVIDERS[Math.floor(Math.random() * MOCK_PROVIDERS.length)];
      
      // Determine action verb based on category
      const action = randomProvider.category === RechargeCategory.MOBILE ? 'recarregou' : 'comprou';
      
      setNotification({ 
        name: randomName, 
        amount: randomAmount,
        product: randomProvider.name,
        action: action
      });
      
      setVisible(true);

      // Hide after 4 seconds (display duration)
      timeoutId = setTimeout(() => {
        setVisible(false);
        scheduleNext();
      }, 4000);
    };

    const scheduleNext = () => {
      // Random delay between 20 and 25 seconds (20000ms - 25000ms)
      const min = 20000;
      const max = 25000;
      const delay = Math.floor(Math.random() * (max - min + 1)) + min;
      
      timeoutId = setTimeout(triggerNotification, delay);
    };

    // Initial delay before the first notification (3 seconds)
    timeoutId = setTimeout(triggerNotification, 3000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isAuth]);

  if (!isAuth || !visible) return null;

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 animate-in slide-in-from-right-10 fade-in duration-500 pointer-events-none">
      <div className="bg-neon-card border border-neon/30 rounded-xl p-4 shadow-[0_0_20px_rgba(40,167,69,0.2)] flex items-center gap-4 max-w-[280px] md:max-w-xs backdrop-blur-md relative overflow-hidden">
        {/* Progress bar for timeout visual */}
        <div className="absolute bottom-0 left-0 h-0.5 bg-neon w-full animate-[width-shrink_4s_linear]"></div>
        
        <div className="bg-neon/10 p-2.5 rounded-full text-neon border border-neon/20 shrink-0">
          {notification.action === 'recarregou' ? (
             <Smartphone size={20} fill="currentColor" className="opacity-80" />
          ) : (
             <ShoppingBag size={20} fill="currentColor" className="opacity-80" />
          )}
        </div>
        <div>
          <p className="text-white text-sm font-medium leading-tight">
            <span className="font-bold text-neon">{notification.name}</span>
          </p>
          <p className="text-xs text-gray-300 mt-0.5">
            {notification.action} <span className="text-white font-bold">{formatCurrency(notification.amount)}</span>
            <span className="text-gray-400 ml-1">({notification.product})</span>
          </p>
        </div>
      </div>
    </div>
  );
};
