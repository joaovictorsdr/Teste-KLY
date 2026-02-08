
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import Toast from './Toast';

const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [toast, setToast] = useState<string | null>(null);
  
  const getPageTitle = () => {
    const path = location.pathname.substring(1);
    if (!path) return 'Dashboard';
    const titles: Record<string, string> = {
      dashboard: 'Dashboard',
      reports: 'Relatórios',
      calendar: 'Calendário',
      strategy: 'Estratégia',
      settings: 'Configurações',
      sync: 'Sincronização',
      support: 'Suporte'
    };
    return titles[path] || 'Página';
  };

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between px-6 md:px-8 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 transition-colors">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
        <span className="text-slate-500 text-sm hidden md:inline">Analytics</span>
        <span className="text-slate-500 text-sm hidden md:inline">/</span>
        <span className="text-slate-900 dark:text-white text-sm font-semibold">{getPageTitle()}</span>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <button 
          onClick={toggleDarkMode}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[20px] dark:hidden">dark_mode</span>
          <span className="material-symbols-outlined text-[20px] hidden dark:inline text-yellow-500">light_mode</span>
        </button>

        <button 
          onClick={() => setToast("Não há novas notificações no momento.")}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors relative"
        >
          <span className="material-symbols-outlined text-[20px]">notifications</span>
          <span className="absolute top-2 right-2 size-2 bg-primary rounded-full"></span>
        </button>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800"></div>

        <div className="flex items-center gap-3 group relative cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">Agência KLY</p>
            <p className="text-xs text-slate-500">Administrador</p>
          </div>
          <img 
            alt="User Avatar" 
            className="size-9 rounded-full border border-slate-200" 
            src="https://picsum.photos/seed/kly/100/100" 
          />
          <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2 z-50 overflow-hidden">
            <button 
              onClick={() => navigate('/settings')}
              className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">person</span>
              Meu Perfil
            </button>
            <button 
              onClick={() => navigate('/settings')}
              className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">settings</span>
              Configurações
            </button>
            <div className="h-px bg-slate-200 dark:bg-slate-700 my-1"></div>
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">logout</span>
              Sair da Plataforma
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
